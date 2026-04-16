// src/mocks/handlers/metaphysical.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, getCurrentMockPerson, unauthorized } from '../config'
import { MOCK_METAPHYSICAL } from '../data/metaphysical'

export const metaphysicalHandlers = [
  // GET (learner — own)
  http.get('*/api/space/metaphysical-profile', async () => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()
    return HttpResponse.json({ data: MOCK_METAPHYSICAL[studentId] ?? null })
  }),

  // EXPORT PDF (learner — own)
  http.post('*/api/space/metaphysical-profile/export', async () => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const profile = MOCK_METAPHYSICAL[studentId]
    if (!profile) {
      return HttpResponse.json(
        { statusCode: 422, message: 'Metaphysical profile not found', error: 'Unprocessable Entity', code: 'METAPHYSICAL_PROFILE_EMPTY' },
        { status: 422 },
      )
    }
    return HttpResponse.json({
      data: {
        pdf_url: 'https://mock-r2.nedu.vn/mock/metaphysical-profile.pdf',
        expires_at: new Date(Date.now() + 3600_000).toISOString(),
      },
    })
  }),

  // UPDATE profile (ops_admin / founder only)
  http.patch('*/api/space/metaphysical-profile', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const person = await getCurrentMockPerson()
    if (!person || !['ops_admin', 'founder'].includes(person.primary_role)) {
      return HttpResponse.json(
        { statusCode: 403, message: 'Only ops_admin or founder can update metaphysical profile', error: 'Forbidden', code: 'METAPHYSICAL_UPDATE_FORBIDDEN' },
        { status: 403 },
      )
    }

    const body = await request.json() as any
    const current = (MOCK_METAPHYSICAL[studentId] ?? {}) as any

    const updated = {
      ...current,
      ...body,
      student_id: studentId,
      updated_at: new Date().toISOString(),
    }
    MOCK_METAPHYSICAL[studentId] = updated
    return HttpResponse.json({ data: updated })
  }),
]
