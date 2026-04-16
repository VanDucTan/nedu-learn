// src/mocks/data/assignments.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_ASSIGNMENTS: Record<string, object[]> = {
  [MOCK_PERSONS[0].id]: [
    {
      assignment_id: 'a1s2s3i4-g5n6-7890-assi-gn1234567890',
      course_id: 'c2o3h4o5-r6t7-8901-coho-rt2345678901',
      course_title: 'Thiết Kế Bản Thân Toàn Diện',
      title: 'Nhật ký phản chiếu tuần 6',
      description: 'Viết nhật ký phản chiếu về tuần học vừa qua (500 từ).',
      due_at: '2026-04-10T17:00:00.000Z',
      submission_status: 'pending',
    },
    {
      assignment_id: 'a2s3s4i5-g6n7-8901-assi-gn2345678901',
      course_id: 'c2o3h4o5-r6t7-8901-coho-rt2345678901',
      course_title: 'Thiết Kế Bản Thân Toàn Diện',
      title: 'Case study lãnh đạo cá nhân',
      description: 'Phân tích case study lãnh đạo cá nhân của bản thân.',
      due_at: '2026-04-18T17:00:00.000Z',
      submission_status: 'pending',
    },
    {
      assignment_id: 'a3s4s5i6-g7n8-9012-assi-gn3456789012',
      course_id: 'c2o3h4o5-r6t7-8901-coho-rt2345678901',
      course_title: 'Thiết Kế Bản Thân Toàn Diện',
      title: 'Bài kiểm tra Module 3',
      description: 'Bài kiểm tra cuối Module 3.',
      due_at: '2026-04-01T17:00:00.000Z',
      submission_status: 'graded',
      score: 88,
      feedback: 'Bài làm tốt, cần phát triển thêm phần ví dụ thực tế.',
      submitted_at: '2026-04-01T10:00:00.000Z',
    },
  ],
  [MOCK_PERSONS[1].id]: [],
  [MOCK_PERSONS[2].id]: [],
}
