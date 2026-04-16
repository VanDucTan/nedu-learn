// src/mocks/handlers/assignments.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_ASSIGNMENTS } from '../data/assignments'

export const assignmentHandlers = [
  // LIST
  http.get('*/api/space/assignments', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const url = new URL(request.url)
    const status = url.searchParams.get('status')
    const page  = Number(url.searchParams.get('page')  ?? '1')
    const limit = Number(url.searchParams.get('limit') ?? '20')

    let items = (MOCK_ASSIGNMENTS[studentId] ?? []) as any[]
    if (status) items = items.filter(a => a.submission_status === status)

    const paged = items.slice((page - 1) * limit, page * limit)
    return HttpResponse.json({ data: paged, meta: { page, limit, total: items.length } })
  }),

  // GET ONE (detail + submission)
  http.get('*/api/space/assignments/:id', async ({ params }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const assignment = (MOCK_ASSIGNMENTS[studentId] ?? []).find(
      (a: any) => a.assignment_id === params.id
    ) as any
    if (!assignment) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Assignment not found', error: 'Not Found' },
        { status: 404 },
      )
    }

    const submission = assignment.submission_status !== 'pending' ? {
      id: crypto.randomUUID(),
      text_content: 'Nội dung bài nộp mẫu.',
      status: assignment.submission_status,
      score: assignment.score,
      feedback: assignment.feedback,
      submitted_at: assignment.submitted_at ?? new Date().toISOString(),
      graded_at: assignment.submission_status === 'graded' ? new Date().toISOString() : undefined,
    } : undefined

    return HttpResponse.json({ data: { ...assignment, submission } })
  }),

  // SUBMIT
  http.post('*/api/space/assignments/:id/submit', async ({ params, request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const body = await request.json() as { text_content?: string; file_url?: string; file_name?: string }

    const assignment = (MOCK_ASSIGNMENTS[studentId] ?? []).find(
      (a: any) => a.assignment_id === params.id
    ) as any
    if (!assignment) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Assignment not found', error: 'Not Found' },
        { status: 404 },
      )
    }

    const errors: string[] = []
    if (!body.text_content && !body.file_url) errors.push('text_content or file_url is required')
    if (errors.length) {
      return HttpResponse.json(
        { statusCode: 400, message: errors, error: 'Bad Request' },
        { status: 400 },
      )
    }

    const now = new Date().toISOString()
    const isLate = new Date() > new Date(assignment.due_at)
    const submission = {
      id: crypto.randomUUID(),
      assignment_id: params.id,
      student_id: studentId,
      text_content: body.text_content,
      file_url: body.file_url,
      file_name: body.file_name,
      status: isLate ? 'late' : 'submitted',
      submitted_at: now,
      created_at: now,
      updated_at: now,
    }

    ;(assignment as any).submission_status = isLate ? 'late' : 'submitted'
    ;(assignment as any).submitted_at = now

    return HttpResponse.json({ data: submission }, { status: 201 })
  }),
]
