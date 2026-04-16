# CLAUDE.md — learn.nedu.vn (nedu-learn)
> **NL-CLAUDE-LEARN-001 v1.0 · NhiLe Holdings · 2026-04**
> File self-contained. Đưa file này vào Claude Code → build không cần hỏi thêm.

---

## 1. Mục đích

`learn.nedu.vn` là không gian học cá nhân của học viên Nedu sau khi enroll. Đây là trung tâm của hành trình học: xem video bài giảng, theo dõi tiến trình, nộp bài tập, quản lý lịch học, xem chứng chỉ, và theo dõi hồ sơ phát triển cá nhân (metaphysical profile). Portal hoạt động độc lập với `NQuoc` — nếu NQuoc hỏng, `learn.nedu.vn` vẫn chạy bình thường.

---

## 2. Tech Stack

```
Frontend:     React 19 + TypeScript + Vite 5
Routing:      React Router v6
Server state: TanStack Query v5
Client state: Zustand v5 + Immer
UI:           Tailwind CSS v3 + shadcn/ui + Lucide icons
Notifications: Sonner (toast)
Validation:   Zod
Mocking:      MSW v2 (VITE_ENABLE_MOCKING=true only)
Auth:         Supabase JS v2 — Google OAuth → center-auth-db
Database:     Supabase PostgreSQL (Nedu DB) — RLS bắt buộc
Storage:      Cloudflare R2 (video + materials + certificates)
Deploy:       Vercel
Fonts:        Playfair Display (serif/headlines) + DM Sans (body) + JetBrains Mono (mono)
```

**Quy tắc cứng — KHÔNG vi phạm:**
- FE không chạm DB trực tiếp. Supabase SDK CHỈ dùng cho Auth.
- Mọi API call qua `shared/config/api-client.ts` duy nhất.
- Server state → React Query. Client state → Zustand. KHÔNG trộn.
- Mock ở `src/mocks/` — KHÔNG để trong `modules/`.
- Field naming: `snake_case` toàn bộ (request, response, TypeScript interface).
- Identity key: `person_id` (UUID = `persons.id` từ `center-auth-db`).
- ID: UUID v4. Timestamp: ISO 8601 UTC.

---

## 3. File Structure

```
src/
├── mocks/
│   ├── handlers/
│   │   ├── auth.ts
│   │   ├── space.ts
│   │   ├── enrollments.ts
│   │   ├── enrollment-detail.ts
│   │   ├── lesson-video.ts
│   │   ├── lesson-progress.ts
│   │   ├── lesson-notes.ts
│   │   ├── schedule.ts
│   │   ├── assignments.ts
│   │   ├── payments.ts
│   │   ├── notifications.ts
│   │   ├── certificates.ts
│   │   ├── profile.ts
│   │   ├── metaphysical.ts
│   │   ├── coaching.ts
│   │   └── materials.ts
│   ├── data/
│   │   ├── persons.ts          # MOCK_PERSONS — single source of truth users
│   │   ├── mock-ids.ts         # Registry tập trung mọi UUID mock
│   │   ├── auth.ts
│   │   ├── space.ts
│   │   ├── enrollments.ts
│   │   ├── enrollment-detail.ts
│   │   ├── lesson-video.ts
│   │   ├── lesson-progress.ts
│   │   ├── lesson-notes.ts
│   │   ├── schedule.ts
│   │   ├── assignments.ts
│   │   ├── payments.ts
│   │   ├── notifications.ts
│   │   ├── certificates.ts
│   │   ├── profile.ts
│   │   ├── metaphysical.ts
│   │   ├── coaching.ts
│   │   └── materials.ts
│   ├── browser.ts              # setupWorker — register mọi handler
│   ├── config.ts               # getCurrentMockPerson, unauthorized, forbidden, notFound, badRequest
│   └── init.ts                 # enableMocking()
│
├── modules/
│   ├── auth/
│   │   ├── pages/
│   │   │   ├── AuthPage.tsx        # Google OAuth login
│   │   │   └── AuthCallbackPage.tsx
│   │   ├── stores/
│   │   │   └── auth.store.ts       # initialize(), loginWithGoogle(), logout()
│   │   ├── hooks/
│   │   │   └── useAuth.ts
│   │   ├── api/
│   │   │   └── auth.api.ts         # GET /auth/me
│   │   └── types/
│   │       └── auth.types.ts
│   │
│   ├── space/                      # Dashboard trang chủ (Bàn Học)
│   │   ├── pages/
│   │   │   └── SpacePage.tsx
│   │   ├── components/
│   │   │   ├── WelcomeCard.tsx
│   │   │   ├── HeroContinueCard.tsx
│   │   │   ├── StatsRow.tsx
│   │   │   ├── PaymentAlert.tsx
│   │   │   ├── CourseScrollList.tsx
│   │   │   ├── CourseCard.tsx
│   │   │   ├── UpcomingSessionsList.tsx
│   │   │   ├── DueAssignmentsList.tsx
│   │   │   └── ProfileStrip.tsx
│   │   ├── hooks/
│   │   │   └── useSpace.ts
│   │   ├── api/
│   │   │   └── space.api.ts        # GET /space/me
│   │   ├── constants/
│   │   │   └── space.constants.ts
│   │   └── types/
│   │       └── space.types.ts
│   │
│   ├── enrollments/                # Danh sách + chi tiết khóa học
│   │   ├── pages/
│   │   │   ├── EnrollmentsPage.tsx
│   │   │   └── EnrollmentDetailPage.tsx
│   │   ├── components/
│   │   │   ├── EnrollmentList.tsx
│   │   │   ├── EnrollmentCard.tsx
│   │   │   ├── CourseOutlineTab.tsx
│   │   │   ├── LessonItem.tsx
│   │   │   ├── RetreatInfoCard.tsx
│   │   │   ├── CoachingInfoCard.tsx
│   │   │   └── CourseInfoTab.tsx
│   │   ├── hooks/
│   │   │   ├── useEnrollments.ts
│   │   │   └── useEnrollmentDetail.ts
│   │   ├── api/
│   │   │   └── enrollments.api.ts
│   │   ├── constants/
│   │   │   └── enrollments.constants.ts
│   │   └── types/
│   │       └── enrollments.types.ts
│   │
│   ├── lessons/                    # Video player + notes + materials + progress
│   │   ├── pages/
│   │   │   └── LessonPage.tsx
│   │   ├── components/
│   │   │   ├── VideoPlayer.tsx
│   │   │   ├── VideoControls.tsx
│   │   │   ├── LessonNotes.tsx
│   │   │   ├── LessonMaterials.tsx
│   │   │   └── MarkCompleteButton.tsx
│   │   ├── hooks/
│   │   │   ├── useLessonVideo.ts
│   │   │   ├── useLessonProgress.ts
│   │   │   ├── useLessonNotes.ts
│   │   │   └── useLessonMaterials.ts
│   │   ├── api/
│   │   │   ├── lesson-video.api.ts
│   │   │   ├── lesson-progress.api.ts
│   │   │   ├── lesson-notes.api.ts
│   │   │   └── materials.api.ts
│   │   ├── constants/
│   │   │   └── lessons.constants.ts
│   │   └── types/
│   │       └── lessons.types.ts
│   │
│   ├── schedule/                   # Lịch học (calendar + danh sách)
│   │   ├── pages/
│   │   │   └── SchedulePage.tsx
│   │   ├── components/
│   │   │   ├── CalendarWidget.tsx
│   │   │   ├── SessionList.tsx
│   │   │   └── SessionItem.tsx
│   │   ├── hooks/
│   │   │   └── useSchedule.ts
│   │   ├── api/
│   │   │   └── schedule.api.ts
│   │   ├── constants/
│   │   │   └── schedule.constants.ts
│   │   └── types/
│   │       └── schedule.types.ts
│   │
│   ├── assignments/                # Bài tập + nộp bài
│   │   ├── pages/
│   │   │   └── AssignmentsPage.tsx
│   │   ├── components/
│   │   │   ├── AssignmentList.tsx
│   │   │   ├── AssignmentItem.tsx
│   │   │   └── SubmitModal.tsx
│   │   ├── hooks/
│   │   │   ├── useAssignments.ts
│   │   │   └── useAssignmentDetail.ts
│   │   ├── api/
│   │   │   └── assignments.api.ts
│   │   ├── constants/
│   │   │   └── assignments.constants.ts
│   │   └── types/
│   │       └── assignments.types.ts
│   │
│   ├── payments/                   # Lịch sử thanh toán + xác nhận chuyển khoản
│   │   ├── pages/
│   │   │   └── PaymentsPage.tsx
│   │   ├── components/
│   │   │   ├── PaymentList.tsx
│   │   │   ├── PaymentItem.tsx
│   │   │   └── TransferModal.tsx
│   │   ├── hooks/
│   │   │   └── usePayments.ts
│   │   ├── api/
│   │   │   └── payments.api.ts
│   │   ├── constants/
│   │   │   └── payments.constants.ts
│   │   └── types/
│   │       └── payments.types.ts
│   │
│   ├── notifications/              # Thông báo
│   │   ├── pages/
│   │   │   └── NotificationsPage.tsx
│   │   ├── components/
│   │   │   ├── NotificationList.tsx
│   │   │   └── NotificationItem.tsx
│   │   ├── hooks/
│   │   │   └── useNotifications.ts
│   │   ├── api/
│   │   │   └── notifications.api.ts
│   │   ├── constants/
│   │   │   └── notifications.constants.ts
│   │   └── types/
│   │       └── notifications.types.ts
│   │
│   ├── certificates/               # Chứng chỉ hoàn thành
│   │   ├── pages/
│   │   │   └── CertificatesPage.tsx
│   │   ├── components/
│   │   │   ├── CertificateScroll.tsx
│   │   │   ├── CertificateCard.tsx
│   │   │   ├── CertificateLocked.tsx
│   │   │   └── CertificateModal.tsx
│   │   ├── hooks/
│   │   │   └── useCertificates.ts
│   │   ├── api/
│   │   │   └── certificates.api.ts
│   │   ├── constants/
│   │   │   └── certificates.constants.ts
│   │   └── types/
│   │       └── certificates.types.ts
│   │
│   ├── coaching/                   # Coaching 1:1 sessions + coach notes
│   │   ├── pages/
│   │   │   └── CoachingPage.tsx
│   │   ├── components/
│   │   │   ├── CoachingSessionList.tsx
│   │   │   ├── CoachingSessionItem.tsx
│   │   │   └── CoachNoteModal.tsx
│   │   ├── hooks/
│   │   │   ├── useCoachingSessions.ts
│   │   │   └── useCoachNote.ts
│   │   ├── api/
│   │   │   └── coaching.api.ts
│   │   ├── constants/
│   │   │   └── coaching.constants.ts
│   │   └── types/
│   │       └── coaching.types.ts
│   │
│   ├── metaphysical/               # Hồ sơ phát triển 5 hệ thống (learner: read-only)
│   │   ├── pages/
│   │   │   └── MetaphysicalPage.tsx
│   │   ├── components/
│   │   │   ├── BaziSection.tsx
│   │   │   ├── NskSection.tsx
│   │   │   ├── TuviSection.tsx
│   │   │   ├── NumerologySection.tsx
│   │   │   ├── WesternSection.tsx
│   │   │   └── ExportPdfButton.tsx
│   │   ├── hooks/
│   │   │   └── useMetaphysical.ts
│   │   ├── api/
│   │   │   └── metaphysical.api.ts
│   │   ├── constants/
│   │   │   └── metaphysical.constants.ts
│   │   └── types/
│   │       └── metaphysical.types.ts
│   │
│   └── profile/                    # Thông tin cá nhân + test results + đổi avatar
│       ├── pages/
│       │   └── ProfilePage.tsx
│       ├── components/
│       │   ├── ProfileHeader.tsx
│       │   ├── TestResultCard.tsx
│       │   ├── EnrollmentHistory.tsx
│       │   └── NotificationPreferences.tsx
│       ├── hooks/
│       │   └── useProfile.ts
│       ├── api/
│       │   └── profile.api.ts
│       ├── constants/
│       │   └── profile.constants.ts
│       └── types/
│           └── profile.types.ts
│
├── routes/
│   ├── index.tsx
│   ├── protected.routes.tsx
│   └── public.routes.tsx
│
├── shared/
│   ├── components/
│   │   ├── ui/                     # shadcn components
│   │   ├── ProtectedRoute.tsx
│   │   ├── BottomNav.tsx
│   │   ├── TopBar.tsx
│   │   ├── PageLoader.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   └── Modal.tsx               # Bottom sheet modal (mobile-first)
│   ├── layouts/
│   │   ├── AppLayout.tsx           # TopBar + BottomNav + page outlet
│   │   └── PublicLayout.tsx        # Auth pages
│   ├── config/
│   │   ├── supabase.ts
│   │   ├── api-client.ts           # Bridge duy nhất gọi API
│   │   ├── query-client.ts
│   │   └── env.ts
│   ├── constants/
│   │   └── feature-flags.ts
│   ├── hooks/
│   │   └── useDebounce.ts
│   ├── types/
│   │   └── common.types.ts
│   └── utils/
│       ├── format.ts               # formatCurrency, formatDate, formatDuration
│       └── cn.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

Path aliases: `@` → `src/`, `@shared` → `src/shared/`, `@modules` → `src/modules/`, `@routes` → `src/routes/`.

---

## 4. Database Schema

> **⚠️ NOTE:** FE không viết migration. Schema này để FE hiểu data shape và viết đúng RLS policies khi cần thiết. Backend (api.nedu.vn) là owner của DB.

### Core tables (Nedu DB — borrow, không tạo lại)

```sql
-- student_accounts: identity học viên trong Nedu
-- person_id = persons.id từ center-auth-db (identity master)
-- Chỉ được tạo khi nhận event ENROLLMENT_CREATED từ ops.nedu.vn

-- enrollments: học viên ↔ khóa học
-- lesson_progress: INSERT-only, KHÔNG UPDATE/DELETE
-- courses, lessons, sessions, assignments, payments, notifications,
-- certificates, coaching_sessions, course_materials,
-- metaphysical_profiles, test_results
```

### RLS policies bắt buộc

```sql
-- Mọi bảng đều có policy: student chỉ thấy own data
-- Ví dụ cho enrollments:
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "learner_own_enrollments" ON enrollments
  FOR SELECT USING (student_id = auth.uid());

-- lesson_progress: SELECT + INSERT only, NO UPDATE/DELETE
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "learner_own_progress_read" ON lesson_progress
  FOR SELECT USING (student_id = auth.uid());
CREATE POLICY "learner_own_progress_insert" ON lesson_progress
  FOR INSERT WITH CHECK (student_id = auth.uid());

-- course_materials: chỉ học viên đã enroll mới thấy
-- Dùng enrollment check trước khi generate signed URL
```

---

## 5. TypeScript Types

> Toàn bộ types dùng `snake_case`. Copy từ API Contract v1.2.

```typescript
// shared/types/common.types.ts

export type Role = 'learner' | 'ops_admin' | 'founder'

export interface AuthUser {
  person_id: string           // UUID, = persons.id (center-auth-db)
  email: string
  full_name: string
  phone?: string
  avatar_url?: string
  roles: Role[]
  primary_role: Role
  noi_status?: 'invited' | 'active' | 'rebuilding' | null
  enrolled_at: string         // ISO 8601 UTC
}

export interface StudentAccount {
  id: string                  // UUID — student_accounts.id (nội bộ Nedu)
  person_id: string
  email: string
  full_name: string
  phone?: string
  avatar_url?: string
  roles: Role[]
  primary_role: Role
  source?: string
  consultant_name?: string
  noi_status?: 'invited' | 'active' | 'rebuilding' | null
  enrolled_at: string
  created_at: string
  updated_at: string
}

export interface Enrollment {
  id: string
  student_id: string
  course_id: string
  status: 'active' | 'completed' | 'paused'
  progress_percent: number
  enrolled_at: string
  completed_at?: string
  created_at: string
  updated_at: string
}

export type CourseType = 'retreat' | 'cohort' | 'on_demand' | 'coaching'

export interface Course {
  id: string
  title: string
  course_type: CourseType
  instructor_name: string
  description?: string
  total_lessons: number
  cohort_code?: string
  start_date?: string
  end_date?: string
  location?: string
  created_at: string
  updated_at: string
}

export interface Lesson {
  id: string
  course_id: string
  title: string
  order_index: number
  module_index: number
  duration_seconds?: number
  is_completed?: boolean      // computed by FE from lesson_progress
  is_locked?: boolean         // computed by FE from lesson order
  created_at: string
  updated_at: string
  // r2_video_key: NEVER expose to client — use /api/space/lessons/:id/video-embed
}

export interface LessonProgress {
  id: string
  student_id: string
  lesson_id: string
  course_id: string
  completed_at: string        // INSERT-only
}

export interface LessonNote {
  id: string
  student_id: string
  lesson_id: string
  content: string
  created_at: string
  updated_at: string
}

export interface CourseMaterial {
  id: string
  lesson_id: string
  course_id: string
  title: string
  material_type: 'workbook' | 'slide' | 'template' | 'reading_link'
  file_size_bytes?: number
  external_url?: string
  created_at: string
}

export interface Session {
  id: string
  course_id: string
  title: string
  session_type: 'live_class' | 'coaching' | 'retreat' | 'workshop'
  start_at: string
  end_at: string
  platform: 'zoom' | 'google_meet' | 'offline'
  join_url?: string
  location?: string
  cohort_code?: string
  is_joinable?: boolean
  created_at: string
  updated_at: string
}

export interface Assignment {
  id: string
  course_id: string
  course_title?: string
  title: string
  description: string
  due_at: string
  submission_status?: 'pending' | 'submitted' | 'graded' | 'late'
  score?: number
  feedback?: string
  submitted_at?: string
  created_at: string
  updated_at: string
}

export interface AssignmentSubmission {
  id: string
  assignment_id: string
  student_id: string
  text_content?: string
  file_url?: string
  file_name?: string
  status: 'submitted' | 'graded' | 'late'
  score?: number
  feedback?: string
  submitted_at: string
  graded_at?: string
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  student_id: string
  course_id: string
  course_title: string
  amount: number              // VND
  currency: 'VND'
  installment_label?: string
  status: 'pending' | 'processing' | 'paid'
  due_at?: string
  paid_at?: string
  invoice_url?: string        // R2 signed URL
  transfer_ref?: string
  created_at: string
  updated_at: string
}

export interface Notification {
  id: string
  student_id: string
  notification_type: 'payment_due' | 'assignment_due' | 'schedule_reminder' | 'certificate_unlocked' | 'system'
  title: string
  body: string
  read_at?: string
  action_url?: string
  created_at: string
}

export interface Certificate {
  id: string
  student_id: string
  course_id: string
  course_title: string
  issued_at: string
  certificate_code: string
  pdf_url?: string            // R2 signed URL
  is_locked: boolean
  unlock_condition?: string
  created_at: string
}

export interface CoachingSession {
  id: string
  course_id: string
  student_id: string
  session_index: number
  title: string
  status: 'upcoming' | 'completed'
  scheduled_at: string
  duration_minutes: number
  join_url?: string
  created_at: string
  updated_at: string
}

export interface CoachNote {
  id: string
  coaching_session_id: string
  student_id: string
  content: string
  homework_items: string[]
  created_at: string
  updated_at: string
}

export interface MetaphysicalProfile {
  id: string
  student_id: string
  bazi_json?: Record<string, unknown>
  nsk_json?: Record<string, unknown>
  tuvi_json?: Record<string, unknown>
  numerology_json?: Record<string, unknown>
  western_json?: Record<string, unknown>
  recommended_path_note?: string
  last_updated_by?: string
  updated_at: string
}

export interface TestResult {
  id: string
  student_id: string
  test_type: string
  result_json: Record<string, unknown>
  taken_at: string
  created_at: string
}

// Space Dashboard (composite response)
export interface SpaceDashboard {
  student: {
    student_id: string
    full_name: string
    noi_status?: string | null
  }
  stats: {
    total_courses: number
    overall_progress_percent: number
    total_certificates: number
  }
  pending_payment?: {
    payment_id: string
    course_title: string
    installment_label?: string
    amount: number
    due_at: string
  }
  continue_learning?: {
    enrollment_id: string
    course_id: string
    course_title: string
    course_type: CourseType
    instructor_name: string
    progress_percent: number
    next_lesson_id: string
    next_lesson_title: string
  }
  upcoming_sessions: Array<{
    session_id: string
    title: string
    start_at: string
    end_at: string
    platform: string
    join_url?: string
    course_title: string
  }>
  due_assignments: Array<{
    assignment_id: string
    title: string
    course_title: string
    due_at: string
    status: string
  }>
}
```

---

## 6. API Contracts

> Base URL: `VITE_API_URL/api` — api-client.ts tự thêm `/api` prefix.
> Auth: Bearer JWT từ Supabase session — api-client.ts tự gắn.
> **⚠️ URL scope: Contract dùng `/space/*`. IT Lead cần confirm Option A (đổi thành `/learn/*`) trước khi BE build.**

### Auth

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/auth/me` | Required | Lấy thông tin user hiện tại. 401 nếu chưa có student_account (chưa enrolled) |

**Response GET /auth/me:**
```json
{
  "data": {
    "person_id": "uuid",
    "email": "string",
    "full_name": "string",
    "avatar_url": "string?",
    "roles": ["learner"],
    "primary_role": "learner",
    "noi_status": "active | invited | rebuilding | null",
    "enrolled_at": "ISO8601"
  }
}
```

### Space (Dashboard)

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/me` | Required | Dashboard tổng hợp — stats, continue learning, upcoming sessions, due assignments, pending payment |

### Enrollments

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/enrollments` | Required | Danh sách khóa học đang/đã học. Query: `?status=active\|completed\|paused`, `?course_type=retreat\|cohort\|on_demand\|coaching`, `?page=1&limit=20` |
| GET | `/space/enrollments/:id` | Required | Chi tiết một khóa học — course info + lessons array + progress + retreat_info/coaching_info nếu applicable |

### Lessons (Video + Progress + Notes + Materials)

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/lessons/:id/video-embed` | Required | Lấy signed URL để embed video. 403 nếu không enrolled. 503 nếu R2 unavailable |
| POST | `/space/lesson-progress` | Required | Đánh dấu lesson hoàn thành. Body: `{ lesson_id, course_id }`. INSERT-only |
| GET | `/space/lessons/:lessonId/notes` | Required | Danh sách notes cho lesson |
| POST | `/space/lessons/:lessonId/notes` | Required | Tạo note mới. Body: `{ content }` |
| PATCH | `/space/lessons/:lessonId/notes/:noteId` | Required | Cập nhật note. Body: `{ content }` |
| GET | `/space/lessons/:lessonId/materials` | Required | Danh sách tài liệu cho lesson |
| GET | `/space/materials/:id/download` | Required | Lấy signed URL download (TTL 1 giờ). 403 nếu không enrolled |

**Response GET /space/lessons/:id/video-embed:**
```json
{
  "data": {
    "lesson_id": "uuid",
    "signed_url": "https://r2.nedu.vn/...",
    "expires_at": "ISO8601"
  }
}
```

### Schedule

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/schedule` | Required | Lịch học + event dates. Query: `?month=2026-04` (YYYY-MM) |

**Response:**
```json
{
  "data": {
    "sessions": [...],
    "event_dates": ["2026-04-09", "2026-04-11"]
  }
}
```

### Assignments

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/assignments` | Required | Danh sách bài tập. Query: `?status=pending\|submitted\|graded\|late`, `?page=1&limit=20` |
| GET | `/space/assignments/:id` | Required | Chi tiết + submission (nếu đã nộp) |
| POST | `/space/assignments/:id/submit` | Required | Nộp bài. Body: `{ text_content?, file_url?, file_name? }` — cần ít nhất 1 |

### Payments

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/payments` | Required | Danh sách thanh toán. Query: `?page=1&limit=20` |
| POST | `/space/payments/:id/confirm-transfer` | Required | Xác nhận đã chuyển khoản. Body: `{ transfer_ref? }` |

### Notifications

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/notifications` | Required | Danh sách thông báo. Query: `?is_read=true\|false`, `?page=1&limit=20` |
| PATCH | `/space/notifications/:id/read` | Required | Đánh dấu đã đọc |
| PATCH | `/space/notifications/read-all` | Required | Đánh dấu tất cả đã đọc |
| GET | `/space/notification-preferences` | Required | Lấy cài đặt thông báo |
| PATCH | `/space/notification-preferences` | Required | Cập nhật cài đặt. Body: `{ push_enabled?, email_enabled? }` |

### Certificates

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/certificates` | Required | Danh sách chứng chỉ (cả locked) |
| GET | `/space/certificates/:id/download` | Required | Signed URL để download PDF. 403 nếu is_locked=true |

### Coaching

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/coaching-sessions` | Required | Danh sách buổi coaching. Query: `?enrollment_id=uuid`, `?status=upcoming\|completed` |
| GET | `/space/coaching-sessions/:id/notes` | Required | Ghi chú buổi coaching (read-only với learner) |

### Metaphysical

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/metaphysical-profile` | Required | Hồ sơ phát triển 5 hệ thống |
| GET | `/space/metaphysical-profile/export-pdf` | Required | Signed URL để download PDF hồ sơ |

### Profile

| Method | Path | Auth | Mô tả |
|--------|------|------|-------|
| GET | `/space/profile` | Required | Thông tin đầy đủ + test results |
| PATCH | `/space/profile` | Required | Cập nhật avatar_url, phone |

---

## 7. Pages & Components

> **Design system:** Gold (#F5B731) + Obsidian (#1A1816). Mobile-first, max-width 420px.
> **Fonts:** Playfair Display (serif) cho headings/display, DM Sans (body), JetBrains Mono (mono/code/labels).

### Auth Flow

**AuthPage (`/auth`)**
- Layout: fullscreen, màu nền `#FAFAF8`, logo "learn.nedu" ở trên
- Nút duy nhất: "Đăng nhập bằng Google" (nền `#1A1816`, text gold)
- Click → `supabase.auth.signInWithOAuth({ provider: 'google' })`
- Sau OAuth redirect → `/auth-callback`

**AuthCallbackPage (`/auth-callback`)**
- Hiện spinner trong khi xử lý
- Gọi `GET /api/auth/me` để check xem đã có student_account chưa
- Nếu 401 AUTH_USER_NOT_FOUND → hiện màn hình "Tài khoản đang được kích hoạt, vui lòng liên hệ consultant"
- Nếu success → redirect `/` (SpacePage)

---

### SpacePage (`/`) — "Bàn Học Cá Nhân"

Route: `/` · Auth: Required · Role: learner

**Layout (từ prototype):**
- TopBar: logo "learn.nedu" (Playfair serif), notification icon (với red dot nếu có unread), avatar
- Page scroll với padding bottom cho BottomNav
- BottomNav: 5 tabs — Bàn Học (home), Khóa Học (book), Lịch (calendar), Bài Tập (clipboard), Hồ Sơ (user)

**Sections (theo thứ tự từ trên xuống):**

1. **WelcomeCard**
   - Background: gradient `#1A1816` → `#2C2A26`
   - Hiển thị: ngày tháng (mono uppercase), "Chào [full_name]" (Playfair 22px), N-ơi status pill nếu có (`noi_status`)
   - Stats row: 3 stat blocks — tổng khóa, % overall progress, tổng chứng chỉ
   - Data: từ `SpaceDashboard.student` + `SpaceDashboard.stats`

2. **PaymentAlert** (chỉ hiện nếu có `pending_payment`)
   - Background đỏ nhạt, icon ⚠️
   - Hiện: tên khóa, đợt thanh toán, số tiền, hạn chót
   - Nút "Thanh toán ngay" → mở TransferModal (thuộc module payments)

3. **HeroContinueCard** (chỉ hiện nếu có `continue_learning`)
   - Background: Obsidian
   - Label mono uppercase "TIẾP TỤC HỌC"
   - Course title (Playfair 16px), instructor
   - Progress bar (gold fill, hiện %)
   - CTA button gold: play icon + "Bài [X] · [title]" → navigate tới `/lessons/:next_lesson_id`

4. **Section "Lịch học sắp tới"** (chỉ hiện nếu có `upcoming_sessions`)
   - `SessionItem` list: ngày (Playfair số to + mon), tên session, badge loại (Zoom/Meet/Offline)
   - Click → mở modal với link join + thông tin chi tiết

5. **Section "Bài tập cần nộp"** (chỉ hiện nếu có `due_assignments`)
   - `AssignmentItem` compact: icon 📝, tên, hạn nộp (đỏ nếu < 24h)
   - Click → navigate tới `/assignments`

6. **Section "Khóa học của tôi"**
   - Horizontal scroll `CourseCard` list
   - Mỗi card: badge loại khóa học (retreat=purple, cohort=gray, on_demand=gold, coaching=amber), tên (Playfair), instructor, progress bar
   - Retreat: hiện countdown timer (ngày/giờ/phút)
   - Click → navigate `/enrollments/:id`

7. **ProfileStrip** (cuối trang)
   - Background: gradient vàng nhạt
   - Icon 🌟, label "HỒ SƠ PHÁT TRIỂN", tên học viên, tags (noi_status, test type)
   - Click → navigate `/profile`

**Empty states:**
- Không có khóa học → card "Chưa có khóa học nào. Liên hệ consultant để đăng ký."
- Loading → skeleton placeholders cho mỗi section

---

### EnrollmentsPage (`/courses`) — "Khóa Học Của Tôi"

Route: `/courses` · Auth: Required

**Layout:**
- TopBar với back button khi xem detail
- Filter tabs: Tất cả / Đang học / Đã hoàn thành (query `?status=`)
- List `EnrollmentCard` dọc

**EnrollmentCard:**
- Badge loại khóa học (màu sắc như trên)
- Tên khóa (Playfair), instructor avatar dot + tên
- Progress bar nếu có lessons
- Retreat: countdown timer thay progress bar
- Coaching: "Buổi X/12 · Next: [date]"
- Click → navigate `/courses/:enrollment_id`

**EnrollmentDetailPage (`/courses/:id`)**

Modal hoặc trang riêng với tabs:

**Tab "Nội dung":**
- CourseOutlineTab: danh sách lesson theo module_index
- Mỗi LessonItem: số thứ tự (circle — gray=chưa học, obsidian/gold=đã học, gold border=đang học/current), tên, thời lượng, icon play
- Lesson locked: icon khóa, không click được
- Click lesson unlocked → navigate `/lessons/:lesson_id?enrollment_id=:id`

**Tab "Thông tin":**
- CourseInfoTab: mô tả, instructor, ngày bắt đầu/kết thúc, cohort_code nếu có

**Tab "Retreat"** (chỉ hiện nếu course_type = retreat):
- RetreatInfoCard: địa điểm, countdown ngày/giờ/phút/giây, prep checklist

**Tab "Coaching"** (chỉ hiện nếu course_type = coaching):
- CoachingInfoCard: tổng buổi, đã hoàn thành, buổi tiếp theo + join link

---

### LessonPage (`/lessons/:id`) — Video Player

Route: `/lessons/:id?enrollment_id=xxx` · Auth: Required

**Layout (chiếm toàn màn hình khi xem video):**

1. **VideoPlayer** (aspect-ratio 16/9)
   - Gọi `GET /space/lessons/:id/video-embed` → nhận `signed_url`
   - Render `<video src={signed_url}>` hoặc embed dựa vào URL type
   - **QUAN TRỌNG:** Signed URL có TTL — auto refresh trước khi hết hạn
   - Placeholder loading: dark background + spinner
   - Error state: "Video đang được chuẩn bị, quay lại sau" nếu 503

2. **VideoControls** bên dưới player:
   - Nút "← Bài trước" / "Bài tiếp →" (navigate giữa lessons)
   - Nút "✓ Đánh dấu hoàn thành" → POST `/space/lesson-progress` (disable sau khi click, hiện checkmark)
   - Progress indicator: "Bài X / Y"

3. **Tabs bên dưới:** Ghi chú | Tài liệu

**Tab Ghi chú (LessonNotes):**
- Textarea (DM Sans, border gold on focus) — placeholder "Ghi chú của bạn..."
- Nút "Lưu" → POST `/space/lessons/:id/notes`
- Danh sách notes cũ theo thứ tự mới nhất
- Mỗi note: content, timestamp, nút edit (inline) + delete
- Khi edit: textarea inline, nút "Cập nhật" → PATCH `/space/lessons/:lessonId/notes/:noteId`

**Tab Tài liệu (LessonMaterials):**
- Danh sách `CourseMaterial`
- Mỗi item: icon theo type (📄 PDF, 📊 Slide, 📝 Template, 🔗 Reading)
- Tên file, kích thước (nếu có)
- Nút "Tải về" → GET `/space/materials/:id/download` → mở URL trong tab mới
- reading_link type → mở `external_url` trực tiếp

---

### SchedulePage (`/schedule`) — "Lịch Học"

Route: `/schedule` · Auth: Required

**Layout:**

1. **CalendarWidget:**
   - Tháng/năm navigation (← →)
   - Grid 7 cột (T2–CN)
   - Cell: số ngày, dot vàng nếu có event, dot tím nếu retreat event
   - Cell.today: background Obsidian, text gold
   - Click ngày → scroll đến sessions của ngày đó

2. **Session list theo tháng hiện tại:**
   - Gọi `GET /space/schedule?month=2026-04`
   - Group by ngày
   - SessionItem: ngày lớn (Playfair gold), divider, tên session, badge (Zoom/Google Meet/Offline/Retreat)
   - Nếu `is_joinable: true` → hiện nút "Tham gia ngay" → mở `join_url`

**Empty state:** "Chưa có lịch học trong tháng này."

---

### AssignmentsPage (`/assignments`) — "Bài Tập"

Route: `/assignments` · Auth: Required

**Layout:**

1. Filter tabs: Tất cả / Cần nộp / Đã nộp / Đã chấm

2. **AssignmentItem list:**
   - Icon 📝, tên bài tập, tên khóa học
   - Hạn nộp: màu đỏ + font weight nếu < 24h
   - Badge trạng thái: pending (amber), submitted (gold), graded (green), late (red)
   - Score + feedback nếu đã chấm
   - Click → mở SubmitModal (nếu pending/late) hoặc xem kết quả (nếu graded)

**SubmitModal (bottom sheet):**
- Tiêu đề: tên bài tập
- Tab "Viết bài": textarea `text_content` (required nếu không có file)
- Tab "Đính kèm file": upload zone (drag & drop style)
  - Chấp nhận: PDF, doc, docx, jpg, png
  - Sau khi chọn file → hiện tên file + "Sẵn sàng nộp"
  - (Upload flow: FE call GET để lấy presigned URL upload → PUT file → lấy `file_url`)
- Nút "Nộp bài" (full-width, Obsidian bg + gold text) → POST `/space/assignments/:id/submit`
- Success: confetti animation + "Đã nộp thành công!" → đóng modal, refresh list

---

### PaymentsPage (trong ProfilePage hoặc tab riêng) — "Thanh Toán"

Route: `/profile/payments` · Auth: Required

**Layout:**

1. Summary card nếu có pending payment (nền đỏ nhạt)

2. **PaymentItem list:**
   - Icon 💳, tên khóa + đợt thanh toán
   - Số tiền (JetBrains Mono, đỏ nếu pending, gold nếu paid)
   - Ngày hạn / ngày đã thanh toán
   - Status badge
   - Nếu paid: link "Tải hóa đơn" → GET invoice_url

**TransferModal (khi click "Thanh toán" từ PaymentAlert hoặc PaymentItem pending):**
- Bank card (Obsidian bg): tên ngân hàng, số tài khoản (có nút copy), tên chủ TK
- QR code placeholder
- Số tiền lớn (Playfair, màu đỏ)
- Ghi chú chuyển khoản (copy được)
- Upload biên lai (optional)
- Input `transfer_ref` (optional)
- Nút "Đã chuyển khoản" → POST `/space/payments/:id/confirm-transfer`
- Success state: icon ✅, "Cảm ơn! Ops sẽ xác nhận trong 24 giờ."

---

### ProfilePage (`/profile`) — "Hồ Sơ"

Route: `/profile` · Auth: Required

**Tabs:** Thông tin | Hồ sơ phát triển | Thanh toán | Chứng chỉ

**Tab Thông tin:**
- Avatar (circle, click để đổi ảnh) + tên + email
- Kết quả test từ `nedu.vn` (TestResultCard): loại test, ngày làm, kết quả summary
- Lịch sử khóa học (EnrollmentHistory): list compact với % progress
- Nút "Đổi avatar" → PATCH `/space/profile`

**Tab Hồ sơ phát triển (MetaphysicalPage):**
- 5 accordion sections: BaZi / NSK / Tử Vi / Numerology / Western
- Mỗi section: title, mô tả summary từ `*_json`
- Nếu `*_json = null` → "Chưa có dữ liệu. Liên hệ consultant để cập nhật."
- `recommended_path_note` nếu có: card vàng nhạt
- Nút "Xuất PDF" → GET `/space/metaphysical-profile/export-pdf` → download

**Tab Thanh toán:** Embed PaymentsPage content

**Tab Chứng chỉ (CertificatesPage):**
- CertificateScroll horizontal
- CertificateCard (đã unlock): gradient Obsidian, icon 🎓, tên khóa, ngày, nút "Tải về" → GET `/space/certificates/:id/download`
- CertificateLocked: dashed border, mờ, `unlock_condition` text
- Click card đã unlock → CertificateModal: hiển thị cert đầy đủ với tên học viên + tên khóa + ngày + certificate_code

---

### NotificationsPage (slide-in từ icon chuông)

Route: `/notifications` hoặc modal full-screen

- Danh sách NotificationItem: icon theo type, tiêu đề (bold nếu chưa đọc), nội dung, timestamp
- Unread: background nhẹ hơn
- Click → đánh dấu đọc + navigate `action_url` nếu có
- Header: "Tất cả thông báo" + nút "Đánh dấu tất cả đã đọc"

---

### CoachingPage (`/coaching`) — accessible từ EnrollmentDetail

Route: `/courses/:id/coaching` · Auth: Required

- Danh sách CoachingSession: index, title, status badge, ngày giờ
- upcoming: nút "Tham gia" nếu gần đến giờ, join_url
- completed: nút "Xem ghi chú"
- CoachNoteModal: `content` (markdown-like text), `homework_items` (checklist display)

---

## 8. Shared Components

| Component | Mô tả |
|-----------|-------|
| `BottomNav.tsx` | 5 tabs mobile: Bàn Học / Khóa Học / Lịch / Bài Tập / Hồ Sơ. Active = gold. Icons: Lucide |
| `TopBar.tsx` | Logo + notification bell (red dot) + avatar. Sticky top, backdrop blur |
| `Modal.tsx` | Bottom sheet modal — animate from bottom, overlay backdrop, close on overlay click. Props: `isOpen`, `onClose`, `title`, `children` |
| `PageLoader.tsx` | Fullscreen spinner khi loading initial data |
| `EmptyState.tsx` | Icon + title + optional subtitle. Props: `icon`, `title`, `subtitle` |
| `ErrorState.tsx` | Lỗi API + nút "Thử lại". Props: `message`, `onRetry` |
| `ProgressBar.tsx` | Gold gradient fill, animate on mount. Props: `percent`, `height`, `showLabel` |
| `StatusBadge.tsx` | Badge màu theo status/type. Props: `status`, `variant` |
| `Avatar.tsx` | Circle avatar với fallback initials gradient |
| `CopyButton.tsx` | Copy text to clipboard + toast confirm |

---

## 9. AI Prompts

Không có AI features trong Phase 2 của `learn.nedu.vn`.

---

## 10. Build Order

### Sprint 1 — Foundation (Ngày 1–2)

**Mục tiêu:** Repo setup, auth hoạt động, có thể login bằng Google.

1. Init project: `npm create vite@latest nedu-learn -- --template react-ts`
2. Install toàn bộ dependencies theo §2 Tech Stack
3. Tạo folder structure theo §3
4. Tạo `shared/config/supabase.ts`, `api-client.ts`, `query-client.ts`, `env.ts`
5. Tạo `src/mocks/data/persons.ts`, `mock-ids.ts`, `config.ts`, `init.ts`, `browser.ts`
6. Tạo MSW handler: `auth.ts` + `space.ts` (minimal)
7. Tạo `AuthPage.tsx` + `AuthCallbackPage.tsx`
8. Tạo `auth.store.ts` (Zustand): `initialize()`, `loginWithGoogle()`, `logout()`
9. Setup routes: `ProtectedRoute.tsx`, `public.routes.tsx`, `protected.routes.tsx`
10. Verify: app load, console `[MSW] Mocking enabled.`, `/api/auth/me` trả mock 200

**Deliverable:** Login với Google mock account → redirect về `/`

---

### Sprint 2 — Space Dashboard (Ngày 2–4)

**Mục tiêu:** Dashboard hoạt động với mock data đầy đủ.

1. Tạo `AppLayout.tsx` (TopBar + BottomNav + Outlet)
2. Tạo shared components: `BottomNav`, `TopBar`, `Modal`, `ProgressBar`, `EmptyState`, `ErrorState`, `Avatar`
3. Tạo MSW `mocks/data/space.ts` + `handlers/space.ts`
4. Build `SpacePage.tsx` với đủ 7 sections
5. Build `WelcomeCard`, `HeroContinueCard`, `StatsRow`, `PaymentAlert`, `CourseScrollList`, `CourseCard`, `SessionItem`, `AssignmentItem` (compact), `ProfileStrip`
6. Hook `useSpace.ts` với React Query

**Deliverable:** Dashboard hiện đầy đủ data mock, navigate sang các trang khác qua BottomNav

---

### Sprint 3 — Enrollments & Lessons (Ngày 4–7)

**Mục tiêu:** Học viên xem được danh sách khóa học và bật video.

1. Tạo MSW: `enrollments.ts`, `enrollment-detail.ts`, `lesson-video.ts`, `lesson-progress.ts`
2. Build `EnrollmentsPage.tsx` + `EnrollmentCard.tsx`
3. Build `EnrollmentDetailPage.tsx` với 4 tabs (Nội dung, Thông tin, Retreat, Coaching)
4. Build `CourseOutlineTab`, `LessonItem`, `RetreatInfoCard`, `CoachingInfoCard`
5. Build `LessonPage.tsx` + `VideoPlayer.tsx` + `VideoControls.tsx`
6. Build `MarkCompleteButton` → POST progress
7. Implement auto-complete logic: khi xem đủ 80% video → auto POST progress

**Deliverable:** Click lesson → xem video → đánh dấu hoàn thành → progress bar cập nhật

---

### Sprint 4 — Resources & Schedule (Ngày 7–9)

**Mục tiêu:** Tài liệu và lịch học hoạt động.

1. Tạo MSW: `lesson-notes.ts`, `materials.ts`, `schedule.ts`
2. Build tabs Ghi chú + Tài liệu trong LessonPage
3. Build `SchedulePage.tsx` + `CalendarWidget.tsx` + `SessionList.tsx`
4. Calendar: tô màu ngày có event, navigate tháng, click ngày scroll

**Deliverable:** Xem/tạo ghi chú trong lesson, download tài liệu, xem lịch tháng

---

### Sprint 5 — Assignments & Payments (Ngày 9–11)

**Mục tiêu:** Nộp bài và thanh toán hoạt động.

1. Tạo MSW: `assignments.ts`, `payments.ts`
2. Build `AssignmentsPage.tsx` + `AssignmentItem.tsx` + `SubmitModal.tsx`
3. Build `PaymentsPage.tsx` + `PaymentItem.tsx` + `TransferModal.tsx`
4. Implement file upload flow (presigned URL pattern)

**Deliverable:** Nộp bài tập (text + file), xác nhận chuyển khoản

---

### Sprint 6 — Profile, Certificates, Notifications (Ngày 11–13)

**Mục tiêu:** Profile đầy đủ với chứng chỉ và thông báo.

1. Tạo MSW: `certificates.ts`, `notifications.ts`, `profile.ts`, `metaphysical.ts`, `coaching.ts`
2. Build `ProfilePage.tsx` với 4 tabs
3. Build `CertificatesPage` + `CertificateCard` + `CertificateModal`
4. Build `MetaphysicalPage` (5 accordions)
5. Build `NotificationsPage` + unread badge logic
6. Build `CoachingPage` + `CoachNoteModal`

**Deliverable:** Profile đầy đủ, xem + download chứng chỉ, xem thông báo

---

### Sprint 7 — Polish & Deploy (Ngày 13–14)

1. Mobile responsive check toàn bộ (375px, 414px)
2. Loading skeleton cho mọi trang
3. Error boundaries + ErrorState components
4. Empty states
5. Vercel deploy + env vars setup
6. Smoke test trên production URL

**Deliverable:** Live tại `learn.nedu.vn` (hoặc preview URL Vercel)

---

## 11. Environment Variables

```bash
# .env.local

# Supabase (Nedu DB + Central Auth)
VITE_SUPABASE_URL=https://[nedu-project].supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...

# Backend API
VITE_API_URL=https://api.nedu.vn

# MSW Mocking (chỉ bật khi dev)
VITE_ENABLE_MOCKING=true

# App
VITE_APP_URL=https://learn.nedu.vn
```

```bash
# .env.example (commit lên git, KHÔNG có giá trị thật)
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_API_URL=
VITE_ENABLE_MOCKING=false
VITE_APP_URL=
```

**Vercel Environment Variables** (set trên dashboard):
- `VITE_SUPABASE_URL` — Production value
- `VITE_SUPABASE_ANON_KEY` — Production value
- `VITE_API_URL` — `https://api.nedu.vn`
- `VITE_ENABLE_MOCKING` — `false`
- `VITE_APP_URL` — `https://learn.nedu.vn`

---

## 12. Câu lệnh mở đầu Claude Code

```
Đọc CLAUDE.md.

Build portal learn.nedu.vn (repo: nedu-learn) theo đúng spec trong file này.
Bắt đầu Sprint 1 (Foundation — setup + auth).
Tạo xong thì list ra tất cả file đã tạo.
Tôi confirm rồi mới qua Sprint 2.
```

---

## Ghi chú IT Lead

### ⚠️ Cần resolve trước khi build BE

1. **URL scope collision:** Contract dùng `/api/space/*` — có thể collision với `ops.nedu.vn` vì BE cũng có module `space`. Option A (recommended): đổi tất cả thành `/api/learn/*`. Sau khi IT Lead confirm, cập nhật tất cả handler paths trong `src/mocks/handlers/`.

2. **Provision flow khác Holdings standard:** `student_accounts` chỉ được tạo khi nhận `ENROLLMENT_CREATED` event từ `ops.nedu.vn`. User có JWT Google hợp lệ nhưng chưa enrolled sẽ nhận `401 AUTH_USER_NOT_FOUND` từ `GET /api/auth/me`. FE đã handle case này (AuthCallbackPage).

3. **Video security:** Video private R2 key KHÔNG BAO GIỜ expose ra client. FE chỉ nhận `signed_url` từ BE sau khi verify enrollment. BE phải implement signed URL refresh trước TTL.

4. **lesson_progress INSERT-only:** BE phải enforce — không có endpoint UPDATE/DELETE trên bảng này. Nếu duplicate insert cùng `(student_id, lesson_id)` → return existing record với 201 (idempotent).
```
