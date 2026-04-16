// src/mocks/data/lesson-video.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_LESSON_VIDEO: Record<string, object | null> = {
  'l1e2s3s4-o5n6-7890-less-on1234567890': {
    lesson_id: 'l1e2s3s4-o5n6-7890-less-on1234567890',
    signed_url: 'https://mock-r2.nedu.vn/videos/lesson-01.mp4?X-Amz-Expires=3600&X-Amz-Signature=mocksig001',
    expires_at: new Date(Date.now() + 3_600_000).toISOString(),
  },
  'l2e3s4s5-o6n7-8901-less-on2345678901': {
    lesson_id: 'l2e3s4s5-o6n7-8901-less-on2345678901',
    signed_url: 'https://mock-r2.nedu.vn/videos/lesson-02.mp4?X-Amz-Expires=3600&X-Amz-Signature=mocksig002',
    expires_at: new Date(Date.now() + 3_600_000).toISOString(),
  },
  'l3e4s5s6-o7n8-9012-less-on3456789012': null,
}

export const MOCK_ENROLLED_LESSON_IDS: Record<string, string[]> = {
  [MOCK_PERSONS[0].id]: [
    'l1e2s3s4-o5n6-7890-less-on1234567890',
    'l2e3s4s5-o6n7-8901-less-on2345678901',
    'l3e4s5s6-o7n8-9012-less-on3456789012',
  ],
  [MOCK_PERSONS[1].id]: ['l2e3s4s5-o6n7-8901-less-on2345678901'],
  [MOCK_PERSONS[2].id]: [],
}
