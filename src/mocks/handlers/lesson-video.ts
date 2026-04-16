// src/mocks/handlers/lesson-video.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_LESSON_VIDEO, MOCK_ENROLLED_LESSON_IDS } from '../data/lesson-video'

export const lessonVideoHandlers = [
  http.get('*/api/space/lessons/:id/video-embed', async ({ params }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const lessonId = params.id as string
    const enrolledLessons = MOCK_ENROLLED_LESSON_IDS[studentId] ?? []

    if (!enrolledLessons.includes(lessonId)) {
      return HttpResponse.json(
        { statusCode: 403, message: 'Lesson does not belong to any active enrollment', error: 'Forbidden', code: 'LESSON_NOT_IN_ENROLLMENT' },
        { status: 403 },
      )
    }

    const videoData = MOCK_LESSON_VIDEO[lessonId]

    if (videoData === null) {
      return HttpResponse.json(
        { statusCode: 503, message: 'Video is not available for this lesson', error: 'Service Unavailable', code: 'R2_SIGNED_URL_UNAVAILABLE' },
        { status: 503 },
      )
    }

    if (!videoData) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Lesson not found', error: 'Not Found' },
        { status: 404 },
      )
    }

    return HttpResponse.json({ data: videoData })
  }),
]
