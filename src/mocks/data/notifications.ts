// src/mocks/data/notifications.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_NOTIFICATIONS: Record<string, object[]> = {
  [MOCK_PERSONS[0].id]: [
    {
      notification_id: 'n1o2t3i4-f5i6-7890-noti-fi1234567890',
      notification_type: 'payment_due',
      title: 'Học phí đang chờ thanh toán',
      body: 'Đợt 2 Retreat Tĩnh Tâm · 5.400.000 đ · Hạn 15/04/2026',
      is_read: false,
      action_url: '/payments',
      created_at: '2026-04-09T08:00:00.000Z',
    },
    {
      notification_id: 'n2o3t4i5-f6i7-8901-noti-fi2345678901',
      notification_type: 'assignment_due',
      title: 'Bài tập sắp đến hạn',
      body: 'Nhật ký phản chiếu tuần 6 · Còn 3 ngày · 10/04/2026',
      is_read: false,
      action_url: '/assignments',
      created_at: '2026-04-09T05:00:00.000Z',
    },
    {
      notification_id: 'n3o4t5i6-f7i8-9012-noti-fi3456789012',
      notification_type: 'schedule_reminder',
      title: 'Live class tối nay 19:00',
      body: 'Thiết Kế Bản Thân Toàn Diện · Zoom · Đừng quên vào đúng giờ',
      is_read: true,
      action_url: '/schedule',
      created_at: '2026-04-09T00:00:00.000Z',
    },
  ],
  [MOCK_PERSONS[1].id]: [],
  [MOCK_PERSONS[2].id]: [],
}
