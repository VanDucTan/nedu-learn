// src/mocks/data/space.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_SPACE_DASHBOARD: Record<string, object> = {
  [MOCK_PERSONS[0].id]: {
    student: {
      student_id: MOCK_PERSONS[0].id,
      full_name: MOCK_PERSONS[0].full_name,
      noi_status: MOCK_PERSONS[0].noi_status,
    },
    stats: {
      total_courses: 4,
      overall_progress_percent: 58,
      total_certificates: 3,
    },
    pending_payment: {
      payment_id: 'f1e2d3c4-b5a6-7890-fedc-ba9876543210',
      course_title: 'Retreat Tĩnh Tâm & Lãnh Đạo Nội Tâm',
      installment_label: 'Đợt 2/2',
      amount: 5400000,
      due_at: '2026-04-15T17:00:00.000Z',
    },
    continue_learning: {
      enrollment_id: 'e1f2a3b4-c5d6-7890-efab-cd1234567890',
      course_id: 'c1d2e3f4-a5b6-7890-cdef-ab1234567890',
      course_title: 'Metacognition & Tư Duy Hệ Thống',
      course_type: 'on_demand',
      instructor_name: 'Instructor 01',
      progress_percent: 35,
      next_lesson_id: 'l1e2s3s4-o5n6-7890-less-on1234567890',
      next_lesson_title: 'Bài 4.3 · Hệ thống tư duy song song',
    },
    upcoming_sessions: [
      {
        session_id: 's1e2s3s4-i5o6-7890-sess-io1234567890',
        title: 'Live Class · Thiết Kế Bản Thân',
        start_at: '2026-04-09T12:00:00.000Z',
        end_at: '2026-04-09T14:00:00.000Z',
        platform: 'zoom',
        join_url: 'https://zoom.us/j/mock001',
        course_title: 'Thiết Kế Bản Thân Toàn Diện',
      },
    ],
    due_assignments: [
      {
        assignment_id: 'a1s2s3i4-g5n6-7890-assi-gn1234567890',
        title: 'Nhật ký phản chiếu tuần 6',
        course_title: 'Thiết Kế Bản Thân Toàn Diện',
        due_at: '2026-04-10T17:00:00.000Z',
        status: 'pending',
      },
    ],
  },
  [MOCK_PERSONS[1].id]: {
    student: {
      student_id: MOCK_PERSONS[1].id,
      full_name: MOCK_PERSONS[1].full_name,
      noi_status: MOCK_PERSONS[1].noi_status,
    },
    stats: { total_courses: 1, overall_progress_percent: 20, total_certificates: 0 },
    upcoming_sessions: [],
    due_assignments: [],
  },
  [MOCK_PERSONS[2].id]: {
    student: {
      student_id: MOCK_PERSONS[2].id,
      full_name: MOCK_PERSONS[2].full_name,
      noi_status: null,
    },
    stats: { total_courses: 0, overall_progress_percent: 0, total_certificates: 0 },
    upcoming_sessions: [],
    due_assignments: [],
  },
}
