// src/mocks/handlers/enrollments.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_ENROLLMENTS } from '../data/enrollments'
// Static import — giữ nhất quán với toàn bộ handlers. Detail data lớn nhưng
// MSW chỉ chạy khi VITE_ENABLE_MOCKING=true nên không ảnh hưởng prod bundle.
import { MOCK_ENROLLMENT_DETAIL } from '../data/enrollment-detail'

export const enrollmentHandlers = [
  // LIST
  http.get('*/api/space/enrollments', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const url = new URL(request.url)
    const status     = url.searchParams.get('status')
    const courseType = url.searchParams.get('course_type')
    const page  = Number(url.searchParams.get('page')  ?? '1')
    const limit = Number(url.searchParams.get('limit') ?? '20')

    let items = (MOCK_ENROLLMENTS[studentId] ?? []) as any[]
    if (status && status !== 'all') items = items.filter(e => e.status === status)
    if (courseType) items = items.filter(e => e.course_type === courseType)

    const paged = items.slice((page - 1) * limit, page * limit)
    return HttpResponse.json({ data: paged, meta: { page, limit, total: items.length } })
  }),

  // GET ONE
  http.get('*/api/space/enrollments/:id', async ({ params }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const ownEnrollments = (MOCK_ENROLLMENTS[studentId] ?? []) as any[]
    const enrollment = ownEnrollments.find((e: any) => e.enrollment_id === params.id)
    if (!enrollment) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Enrollment not found', error: 'Not Found' },
        { status: 404 },
      )
    }

    const detail = MOCK_ENROLLMENT_DETAIL[params.id as string]
    if (!detail) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Enrollment detail not found', error: 'Not Found' },
        { status: 404 },
      )
    }
    return HttpResponse.json({ data: detail })
  }),
]
