// src/mocks/handlers/notifications.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_NOTIFICATIONS } from '../data/notifications'

export const notificationHandlers = [
  // LIST
  http.get('*/api/space/notifications', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const url = new URL(request.url)
    const page  = Number(url.searchParams.get('page')  ?? '1')
    const limit = Number(url.searchParams.get('limit') ?? '20')

    const items = (MOCK_NOTIFICATIONS[studentId] ?? []) as any[]
    const paged = items.slice((page - 1) * limit, page * limit)
    const unreadCount = items.filter(n => !n.is_read).length

    return HttpResponse.json({
      data: { notifications: paged, unread_count: unreadCount },
      meta: { page, limit, total: items.length },
    })
  }),

  // MARK ALL READ
  http.patch('*/api/space/notifications/read-all', async () => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const items = (MOCK_NOTIFICATIONS[studentId] ?? []) as any[]
    const now = new Date().toISOString()
    items.forEach(n => { n.is_read = true; n.read_at = now })

    return HttpResponse.json({ data: { marked_count: items.length } })
  }),

  // MARK SINGLE READ — đặt SAU read-all
  http.patch('*/api/space/notifications/:id/read', async ({ params }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const items = (MOCK_NOTIFICATIONS[studentId] ?? []) as any[]
    const notification = items.find((n: any) => n.notification_id === params.id)
    if (!notification) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Notification not found', error: 'Not Found' },
        { status: 404 },
      )
    }

    notification.is_read = true
    notification.read_at = new Date().toISOString()
    return HttpResponse.json({ data: { notification_id: params.id, is_read: true } })
  }),
]
