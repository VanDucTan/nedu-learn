// src/mocks/data/enrollment-detail.ts

export const MOCK_ENROLLMENT_DETAIL: Record<string, object> = {
  'e2f3a4b5-c6d7-8901-efab-de2345678901': {
    enrollment_id: 'e2f3a4b5-c6d7-8901-efab-de2345678901',
    course: {
      id: 'c2o3h4o5-r6t7-8901-coho-rt2345678901',
      title: 'Thiết Kế Bản Thân Toàn Diện',
      course_type: 'cohort',
      instructor_name: 'Instructor 02',
      description: 'Khóa học 12 tuần thiết kế bản thân toàn diện.',
      total_lessons: 12,
      cohort_code: 'K12',
      start_date: '2026-03-02T00:00:00.000Z',
      end_date: '2026-05-25T00:00:00.000Z',
    },
    progress_percent: 72,
    status: 'active',
    lessons: Array.from({ length: 12 }, (_, i) => ({
      lesson_id: `l${i + 1}e2s3s-o4n5i6-d7${i}-less-on${i}567890`,
      title: `Bài ${i + 1} · Nội dung học`,
      order_index: i + 1,
      module_index: Math.ceil((i + 1) / 3),
      duration_seconds: 1800,
      is_completed: i < 9,
      is_locked: i >= 9,
    })),
  },
  'e1f2a3b4-c5d6-7890-efab-cd1234567890': {
    enrollment_id: 'e1f2a3b4-c5d6-7890-efab-cd1234567890',
    course: {
      id: 'c1r2e3t4-r5e6-7890-cret-re1234567890',
      title: 'Retreat Tĩnh Tâm & Lãnh Đạo Nội Tâm',
      course_type: 'retreat',
      instructor_name: 'Instructor 01',
      total_lessons: 0,
      start_date: '2026-05-22T00:00:00.000Z',
      location: 'Mũi Né, Bình Thuận',
    },
    progress_percent: 0,
    status: 'active',
    lessons: [],
    retreat_info: {
      start_date: '2026-05-22T00:00:00.000Z',
      location: 'Mũi Né, Bình Thuận',
      // Tính động để mock không bị stale sau thời gian — KHÔNG hardcode số ngày cố định
      countdown_days: Math.max(0, Math.ceil((new Date('2026-05-22T00:00:00.000Z').getTime() - Date.now()) / 86_400_000)),
      prep_checklist: ['Chuẩn bị hành lý nhẹ', 'Tắt thông báo điện thoại', 'Hoàn thành bài đọc chuẩn bị'],
    },
  },
  'e4f5a6b7-c8d9-0123-efab-f04567890123': {
    enrollment_id: 'e4f5a6b7-c8d9-0123-efab-f04567890123',
    course: {
      id: 'c4o5a6c7-h8i9-0123-coac-hi4567890123',
      title: 'Coaching Cá Nhân Hóa · Gói 6 Tháng',
      course_type: 'coaching',
      instructor_name: 'Instructor 01',
      total_lessons: 12,
    },
    progress_percent: 33,
    status: 'active',
    lessons: [],
    coaching_info: {
      total_sessions: 12,
      completed_sessions: 4,
      next_session: {
        session_id: 's1e2s3s4-i5o6-7890-sess-io1234567891',
        scheduled_at: '2026-04-11T03:00:00.000Z',
        join_url: 'https://meet.google.com/mock-001',
      },
    },
  },
}
