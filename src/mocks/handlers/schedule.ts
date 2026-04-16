// src/mocks/handlers/schedule.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_SCHEDULE } from '../data/schedule'

export const scheduleHandlers = [
  http.get('*/api/space/schedule', async ({ request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const url = new URL(request.url)
    const month = url.searchParams.get('month')

    let sessions = (MOCK_SCHEDULE[studentId] ?? []) as any[]
    if (month) sessions = sessions.filter(s => s.start_at.startsWith(month))

    const eventDates = [...new Set(sessions.map((s: any) =>
      new Date(s.start_at).toISOString().split('T')[0]
    ))]

    return HttpResponse.json({ data: { sessions, event_dates: eventDates } })
  }),
]
