// src/mocks/handlers/profile.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_PROFILES } from '../data/profile'

export const profileHandlers = [
  // GET
  http.get('*/api/space/profile', async () => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()
    const profile = MOCK_PROFILES[studentId]
    if (!profile) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Profile not found', error: 'Not Found' },
        { status: 404 },
      )
    }
    return HttpResponse.json({ data: profile })
  }),

  // UPDATE notification preferences
  http.patch('*/api/space/profile/notification-preferences', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const body = await request.json() as { push_enabled?: boolean; email_enabled?: boolean }
    const profile = MOCK_PROFILES[studentId] as any
    if (!profile) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Profile not found', error: 'Not Found' },
        { status: 404 },
      )
    }

    if (body.push_enabled !== undefined) profile.notification_preferences.push_enabled = body.push_enabled
    if (body.email_enabled !== undefined) profile.notification_preferences.email_enabled = body.email_enabled

    return HttpResponse.json({ data: profile.notification_preferences })
  }),
]
