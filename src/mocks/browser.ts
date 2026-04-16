// src/mocks/browser.ts
import { setupWorker } from 'msw/browser'
import { authHandlers }            from './handlers/auth'
import { spaceHandlers }           from './handlers/space'
import { enrollmentHandlers }      from './handlers/enrollments'
import { lessonVideoHandlers }     from './handlers/lesson-video'
import { lessonProgressHandlers }  from './handlers/lesson-progress'
import { lessonNoteHandlers }      from './handlers/lesson-notes'
import { scheduleHandlers }        from './handlers/schedule'
import { assignmentHandlers }      from './handlers/assignments'
import { paymentHandlers }         from './handlers/payments'
import { notificationHandlers }    from './handlers/notifications'
import { certificateHandlers }     from './handlers/certificates'
import { profileHandlers }         from './handlers/profile'
import { metaphysicalHandlers }    from './handlers/metaphysical'
import { coachingHandlers }        from './handlers/coaching'
import { materialHandlers }        from './handlers/materials'

export const worker = setupWorker(
  ...authHandlers,
  ...spaceHandlers,
  ...enrollmentHandlers,
  ...lessonVideoHandlers,
  ...lessonProgressHandlers,
  ...lessonNoteHandlers,
  ...scheduleHandlers,
  ...assignmentHandlers,
  ...paymentHandlers,
  ...notificationHandlers,
  ...certificateHandlers,
  ...profileHandlers,
  ...metaphysicalHandlers,
  ...coachingHandlers,
  ...materialHandlers,
)
