// src/mocks/data/lesson-notes.ts
import { MOCK_PERSONS } from './persons'

// Key = `${studentId}_${lessonId}`
export const MOCK_LESSON_NOTES: Record<string, object[]> = {
  [`${MOCK_PERSONS[0].id}_l1e2s3s4-o5n6-7890-less-on1234567890`]: [
    {
      note_id: 'n1o2t3e4-l5e6-7890-note-le1234567890',
      lesson_id: 'l1e2s3s4-o5n6-7890-less-on1234567890',
      content: 'Tư duy song song rất quan trọng — cần áp dụng ngay vào quyết định hàng ngày.',
      created_at: '2026-03-15T10:35:00.000Z',
      updated_at: '2026-03-15T10:35:00.000Z',
    },
    {
      note_id: 'n2o3t4e5-l6e7-8901-note-le2345678901',
      lesson_id: 'l1e2s3s4-o5n6-7890-less-on1234567890',
      content: 'Review lại khái niệm mental models sau bài này.',
      created_at: '2026-03-15T11:00:00.000Z',
      updated_at: '2026-03-16T09:00:00.000Z',
    },
  ],
  [`${MOCK_PERSONS[0].id}_l2e3s4s5-o6n7-8901-less-on2345678901`]: [],
  [`${MOCK_PERSONS[1].id}_l1e2s3s4-o5n6-7890-less-on1234567890`]: [],
}
