// src/mocks/data/payments.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_PAYMENTS: Record<string, object[]> = {
  [MOCK_PERSONS[0].id]: [
    {
      payment_id: 'p1a2y3m4-e5n6-7890-paym-en1234567890',
      course_title: 'Retreat Tĩnh Tâm & Lãnh Đạo Nội Tâm',
      installment_label: 'Đợt 2/2',
      amount: 5400000,
      status: 'pending',
      due_at: '2026-04-15T17:00:00.000Z',
      created_at: '2026-04-01T00:00:00.000Z',
      updated_at: '2026-04-01T00:00:00.000Z',
    },
    {
      payment_id: 'p2a3y4m5-e6n7-8901-paym-en2345678901',
      course_title: 'Thiết Kế Bản Thân Toàn Diện · K12',
      amount: 8900000,
      status: 'paid',
      paid_at: '2026-03-02T00:00:00.000Z',
      invoice_url: 'https://mock-r2.nedu.vn/mock/invoice-k12.pdf',
      created_at: '2026-03-02T00:00:00.000Z',
      updated_at: '2026-03-02T00:00:00.000Z',
    },
    {
      payment_id: 'p3a4y5m6-e7n8-9012-paym-en3456789012',
      course_title: 'Coaching Cá Nhân Hóa · Gói 6 Tháng',
      amount: 24000000,
      status: 'paid',
      paid_at: '2026-01-15T00:00:00.000Z',
      invoice_url: 'https://mock-r2.nedu.vn/mock/invoice-coaching.pdf',
      created_at: '2026-01-15T00:00:00.000Z',
      updated_at: '2026-01-15T00:00:00.000Z',
    },
  ],
  [MOCK_PERSONS[1].id]: [
    {
      payment_id: 'p4a5y6m7-e8n9-0123-paym-en4567890123',
      course_title: 'Khai Mở Tiềm Năng · K9',
      amount: 7500000,
      status: 'paid',
      paid_at: '2025-09-01T00:00:00.000Z',
      created_at: '2025-09-01T00:00:00.000Z',
      updated_at: '2025-09-01T00:00:00.000Z',
    },
  ],
  [MOCK_PERSONS[2].id]: [],
}
