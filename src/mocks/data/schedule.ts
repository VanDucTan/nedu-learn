// src/mocks/data/schedule.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_SCHEDULE: Record<string, object[]> = {
  [MOCK_PERSONS[0].id]: [
    {
      session_id: 's1e2s3s4-i5o6-7890-sess-io1234567890',
      course_id: 'c2o3h4o5-r6t7-8901-coho-rt2345678901',
      course_title: 'Thiết Kế Bản Thân Toàn Diện',
      title: 'Live Class · Thiết Kế Bản Thân',
      session_type: 'live_class',
      start_at: '2026-04-09T12:00:00.000Z',
      end_at: '2026-04-09T14:00:00.000Z',
      platform: 'zoom',
      join_url: 'https://zoom.us/j/mock001',
      cohort_code: 'K12',
      is_joinable: false,
    },
    {
      session_id: 's2e3s4s5-i6o7-8901-sess-io2345678901',
      course_id: 'c4o5a6c7-h8i9-0123-coac-hi4567890123',
      course_title: 'Coaching Cá Nhân Hóa',
      title: '1:1 Coaching · Buổi 4',
      session_type: 'coaching',
      start_at: '2026-04-11T03:00:00.000Z',
      end_at: '2026-04-11T04:30:00.000Z',
      platform: 'google_meet',
      join_url: 'https://meet.google.com/mock-001',
      is_joinable: false,
    },
    {
      session_id: 's3e4s5s6-i7o8-9012-sess-io3456789012',
      course_id: 'c2o3h4o5-r6t7-8901-coho-rt2345678901',
      course_title: 'Thiết Kế Bản Thân Toàn Diện',
      title: 'Workshop Trải Nghiệm · Chánh Niệm',
      session_type: 'workshop',
      start_at: '2026-04-19T02:00:00.000Z',
      end_at: '2026-04-19T10:00:00.000Z',
      platform: 'offline',
      location: 'Venue TPHCM',
      is_joinable: false,
    },
  ],
  [MOCK_PERSONS[1].id]: [],
  [MOCK_PERSONS[2].id]: [],
}
