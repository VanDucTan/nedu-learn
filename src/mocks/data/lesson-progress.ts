// src/mocks/data/lesson-progress.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_LESSON_PROGRESS: Record<string, object[]> = {
  [MOCK_PERSONS[0].id]: [
    {
      id: 'p1r2o3g4-r5e6-7890-prog-re1234567890',
      student_id: MOCK_PERSONS[0].id,
      lesson_id: 'l1e2s3s4-o5n6-7890-less-on1234567890',
      course_id: 'c1d2e3f4-a5b6-7890-cdef-ab1234567890',
      completed_at: '2026-03-15T10:30:00.000Z',
    },
  ],
  [MOCK_PERSONS[1].id]: [],
  [MOCK_PERSONS[2].id]: [],
}
