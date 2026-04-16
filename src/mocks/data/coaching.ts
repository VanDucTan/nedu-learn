// src/mocks/data/coaching.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_COACHING_SESSIONS: Record<string, object[]> = {
  [MOCK_PERSONS[0].id]: [
    {
      session_id: 's1e2s3s4-i5o6-7890-sess-io1234567891',
      course_id: 'c4o5a6c7-h8i9-0123-coac-hi4567890123',
      session_index: 1,
      title: 'Buổi 1 · Định hướng & mục tiêu 6 tháng',
      status: 'completed',
      scheduled_at: '2026-01-15T03:00:00.000Z',
      duration_minutes: 90,
      coach_note: {
        content: 'Học viên xác định 3 mục tiêu chính cho 6 tháng: sức khoẻ, tư duy, tài chính.',
        homework_items: ['Viết nhật ký buổi sáng 7 ngày', 'Đọc trang 1–50 sách gợi ý'],
      },
    },
    {
      session_id: 's2e3s4s5-i6o7-8901-sess-io2345678902',
      course_id: 'c4o5a6c7-h8i9-0123-coac-hi4567890123',
      session_index: 4,
      title: 'Buổi 4 · Review tiến trình',
      status: 'upcoming',
      scheduled_at: '2026-04-11T03:00:00.000Z',
      duration_minutes: 90,
      join_url: 'https://meet.google.com/mock-001',
    },
  ],
  [MOCK_PERSONS[1].id]: [],
  [MOCK_PERSONS[2].id]: [],
}
