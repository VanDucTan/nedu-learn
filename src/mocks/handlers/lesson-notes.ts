// src/mocks/handlers/lesson-notes.ts
import { http, HttpResponse } from 'msw'
import { getCurrentMockUserId, unauthorized, forbidden } from '../config'
import { MOCK_LESSON_NOTES } from '../data/lesson-notes'
import { MOCK_ENROLLED_LESSON_IDS } from '../data/lesson-video'

export const lessonNoteHandlers = [
  // GET notes by lesson
  http.get('*/api/space/lessons/:lessonId/notes', async ({ params }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const lessonId = params.lessonId as string
    const enrolledLessons = MOCK_ENROLLED_LESSON_IDS[studentId] ?? []
    if (!enrolledLessons.includes(lessonId)) return forbidden()

    const key = `${studentId}_${lessonId}`
    return HttpResponse.json({ data: MOCK_LESSON_NOTES[key] ?? [] })
  }),

  // CREATE note
  http.post('*/api/space/lessons/:lessonId/notes', async ({ params, request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const lessonId = params.lessonId as string
    const enrolledLessons = MOCK_ENROLLED_LESSON_IDS[studentId] ?? []
    if (!enrolledLessons.includes(lessonId)) return forbidden()

    const body = await request.json() as { content?: string }
    if (!body.content?.trim()) {
      return HttpResponse.json(
        { statusCode: 400, message: ['content should not be empty'], error: 'Bad Request' },
        { status: 400 },
      )
    }

    const now = new Date().toISOString()
    const note = {
      note_id: crypto.randomUUID(),
      lesson_id: lessonId,
      content: body.content,
      created_at: now,
      updated_at: now,
    }
    const key = `${studentId}_${lessonId}`;
    (MOCK_LESSON_NOTES[key] ??= []).push(note)
    return HttpResponse.json({ data: note }, { status: 201 })
  }),

  // UPDATE note
  http.patch('*/api/space/lessons/:lessonId/notes/:noteId', async ({ params, request }) => {
    const studentId = await getCurrentMockUserId()
    if (!studentId) return unauthorized()

    const lessonId = params.lessonId as string
    const noteId = params.noteId as string

    const body = await request.json() as { content?: string }
    if (!body.content?.trim()) {
      return HttpResponse.json(
        { statusCode: 400, message: ['content should not be empty'], error: 'Bad Request' },
        { status: 400 },
      )
    }

    const key = `${studentId}_${lessonId}`
    const notes = (MOCK_LESSON_NOTES[key] ?? []) as any[]
    const note = notes.find((n: any) => n.note_id === noteId)
    if (!note) {
      return HttpResponse.json(
        { statusCode: 404, message: 'Note not found', error: 'Not Found' },
        { status: 404 },
      )
    }

    note.content = body.content
    note.updated_at = new Date().toISOString()
    return HttpResponse.json({ data: note })
  }),
]
