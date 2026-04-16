// src/mocks/data/profile.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_PROFILES: Record<string, object> = {
  [MOCK_PERSONS[0].id]: {
    student_id: MOCK_PERSONS[0].id,
    full_name: MOCK_PERSONS[0].full_name,
    email: MOCK_PERSONS[0].email,
    phone: '0901 234 567',
    source: 'youtube_nhile',
    consultant_name: MOCK_PERSONS[0].consultant_name,
    enrolled_at: '2025-07-15T00:00:00.000Z',
    stats: { total_courses: 4, total_certificates: 3, progress_percent: 58 },
    noi_community: { status: MOCK_PERSONS[0].noi_status, check_ins: 12, weekly_streak: 7, ninety_day_percent: 78 },
    notification_preferences: { push_enabled: true, email_enabled: true },
  },
  [MOCK_PERSONS[1].id]: {
    student_id: MOCK_PERSONS[1].id,
    full_name: MOCK_PERSONS[1].full_name,
    email: MOCK_PERSONS[1].email,
    enrolled_at: '2025-09-01T00:00:00.000Z',
    stats: { total_courses: 1, total_certificates: 0, progress_percent: 20 },
    noi_community: { status: 'rebuilding' },
    notification_preferences: { push_enabled: false, email_enabled: true },
  },
  [MOCK_PERSONS[2].id]: {
    student_id: MOCK_PERSONS[2].id,
    full_name: MOCK_PERSONS[2].full_name,
    email: MOCK_PERSONS[2].email,
    enrolled_at: '2026-04-01T00:00:00.000Z',
    stats: { total_courses: 0, total_certificates: 0, progress_percent: 0 },
    notification_preferences: { push_enabled: true, email_enabled: true },
  },
}
