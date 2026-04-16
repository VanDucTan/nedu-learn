// src/mocks/handlers/lesson-progress.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_LESSON_PROGRESS } from '../data/lesson-progress'

export const lessonProgressHandlers = [
  http.post('*/api/space/lesson-progress', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const body = await request.json() as { lesson_id?: string; course_id?: string }
    const errors: string[] = []
    if (!body.lesson_id) errors.push('lesson_id should not be empty')
    if (!body.course_id) errors.push('course_id should not be empty')
    if (errors.length) {
      return HttpResponse.json(
        { statusCode: 400, message: errors, error: 'Bad Request' },
        { status: 400 },
      )
    }

    const existing = (MOCK_LESSON_PROGRESS[studentId] ?? []).find(
      (p: any) => p.lesson_id === body.lesson_id
    ) as any
    if (existing) return HttpResponse.json({ data: existing }, { status: 201 })

    const now = new Date().toISOString()
    const record = {
      id: crypto.randomUUID(),
      student_id: studentId,
      lesson_id: body.lesson_id!,
      course_id: body.course_id!,
      completed_at: now,
    }
    ;(MOCK_LESSON_PROGRESS[studentId] ??= []).push(record)
    return HttpResponse.json({ data: record }, { status: 201 })
  }),
]
