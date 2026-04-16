// src/mocks/handlers/payments.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized, notFound } from '../config'
import { MOCK_PAYMENTS } from '../data/payments'

export const paymentHandlers = [
  // LIST
  http.get('*/api/space/payments', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const url = new URL(request.url)
    const status = url.searchParams.get('status')
    const page  = Number(url.searchParams.get('page')  ?? '1')
    const limit = Number(url.searchParams.get('limit') ?? '20')

    let items = (MOCK_PAYMENTS[studentId] ?? []) as any[]
    if (status && status !== 'all') items = items.filter(p => p.status === status)

    const paged = items.slice((page - 1) * limit, page * limit)
    return HttpResponse.json({ data: paged, meta: { page, limit, total: items.length } })
  }),

  // CONFIRM TRANSFER
  http.post('*/api/space/payments/:id/confirm-transfer', async ({ params }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const list = (MOCK_PAYMENTS[studentId] ?? []) as any[]
    const payment = list.find((p: any) => p.payment_id === params.id)
    if (!payment) return notFound()

    if (payment.status !== 'pending') {
      return HttpResponse.json(
        { statusCode: 422, message: 'Payment is not in pending status', error: 'Unprocessable Entity', code: 'PAYMENT_NOT_PENDING', details: { current_status: payment.status } },
        { status: 422 },
      )
    }

    payment.status = 'processing'
    payment.updated_at = new Date().toISOString()
    return HttpResponse.json({ data: payment })
  }),
]
