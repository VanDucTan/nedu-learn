// src/mocks/data/certificates.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_CERTIFICATES: Record<string, object[]> = {
  [MOCK_PERSONS[0].id]: [
    {
      certificate_id: 'c1e2r3t4-i5f6-7890-cert-if1234567890',
      course_id: 'c1p2r3o4-g5r6-7890-prog-ra1234567890',
      course_title: 'Tư Duy Phản Chiếu Nâng Cao',
      issued_at: '2026-03-01T00:00:00.000Z',
      certificate_code: 'NEU-CERT-2026-0301',
      is_locked: false,
      pdf_url: 'https://mock-r2.nedu.vn/mock/cert-001.pdf',
    },
    {
      certificate_id: 'c2e3r4t5-i6f7-8901-cert-if2345678901',
      course_id: 'c2m3e4t5-a6c7-8901-meta-co2345678901',
      course_title: 'Metacognition Level 1',
      issued_at: '2026-01-01T00:00:00.000Z',
      certificate_code: 'NEU-CERT-2026-0101',
      is_locked: false,
      pdf_url: 'https://mock-r2.nedu.vn/mock/cert-002.pdf',
    },
    {
      certificate_id: 'c3e4r5t6-i7f8-9012-cert-if3456789012',
      course_id: 'c3k4h5a6-i7m8-9012-khai-mo3456789012',
      course_title: 'Khai Mở Tiềm Năng',
      issued_at: '2025-12-01T00:00:00.000Z',
      certificate_code: 'NEU-CERT-2025-1201',
      is_locked: false,
      pdf_url: 'https://mock-r2.nedu.vn/mock/cert-003.pdf',
    },
    {
      certificate_id: 'c4e5r6t7-i8f9-0123-cert-if4567890123',
      course_id: 'c2o3h4o5-r6t7-8901-coho-rt2345678901',
      course_title: 'Thiết Kế Bản Thân Toàn Diện',
      is_locked: true,
      unlock_condition: 'Hoàn thành 100% khóa học Thiết Kế Bản Thân',
    },
    {
      certificate_id: 'c5e6r7t8-i9f0-1234-cert-if5678901234',
      course_id: 'c1r2e3t4-r5e6-7890-cret-re1234567890',
      course_title: 'Tĩnh Tâm & Lãnh Đạo',
      is_locked: true,
      unlock_condition: 'Hoàn thành Retreat để mở khoá',
    },
  ],
  [MOCK_PERSONS[1].id]: [],
  [MOCK_PERSONS[2].id]: [],
}
