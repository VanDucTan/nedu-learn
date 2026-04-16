// src/mocks/handlers/coaching.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_COACHING_SESSIONS } from '../data/coaching'

export const coachingHandlers = [
  http.get('*/api/space/coaching-sessions', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const url = new URL(request.url)
    const courseId = url.searchParams.get('course_id')

    let sessions = (MOCK_COACHING_SESSIONS[studentId] ?? []) as any[]
    if (courseId) sessions = sessions.filter((s: any) => s.course_id === courseId)

    return HttpResponse.json({ data: sessions })
  }),
]
