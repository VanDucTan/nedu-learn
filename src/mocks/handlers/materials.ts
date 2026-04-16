// src/mocks/handlers/materials.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized } from '../config'
import { MOCK_MATERIALS } from '../data/materials'

export const materialHandlers = [
  http.get('*/api/space/materials/:lessonId', async ({ params }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()
    const materials = MOCK_MATERIALS[params.lessonId as string] ?? []
    return HttpResponse.json({ data: materials })
  }),
]
