// src/mocks/handlers/space.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_SPACE_DASHBOARD } from '../data/space'

export const spaceHandlers = [
  http.get('*/api/space/me', async () => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()
    const dashboard = MOCK_SPACE_DASHBOARD[studentId] ?? {
      student: { student_id: studentId, full_name: 'Learner', noi_status: null },
      stats: { total_courses: 0, overall_progress_percent: 0, total_certificates: 0 },
      upcoming_sessions: [],
      due_assignments: [],
    }
    return HttpResponse.json({ data: dashboard })
  }),
]
