// src/mocks/handlers/certificates.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized, notFound } from '../config'
import { MOCK_CERTIFICATES } from '../data/certificates'

export const certificateHandlers = [
  // LIST
  http.get('*/api/space/certificates', async () => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()
    return HttpResponse.json({ data: MOCK_CERTIFICATES[studentId] ?? [] })
  }),

  // DOWNLOAD PDF
  http.post('*/api/space/certificates/:id/download', async ({ params }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const cert = (MOCK_CERTIFICATES[studentId] ?? []).find(
      (c: any) => c.certificate_id === params.id
    ) as any
    if (!cert) return notFound()
    if (cert.is_locked) {
      return HttpResponse.json(
        { statusCode: 403, message: 'Certificate is locked', error: 'Forbidden', code: 'CERTIFICATE_LOCKED', details: { unlock_condition: cert.unlock_condition } },
        { status: 403 },
      )
    }
    return HttpResponse.json({
      data: {
        pdf_url: cert.pdf_url ?? 'https://mock-r2.nedu.vn/mock/cert-generated.pdf',
        expires_at: new Date(Date.now() + 3600_000).toISOString(),
      },
    })
  }),
]
