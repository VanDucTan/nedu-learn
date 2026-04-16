// src/mocks/data/mock-ids.ts
// Single source of truth cho mọi mock UUID trong portal learn-nedu.
// Khi BE sinh UUID thật → chỉ cần update tại đây.

export const MOCK_IDS = {
  // ── Persons ──────────────────────────────────────────────────
  persons: {
    learner01:  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    learner02:  'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    learner03:  'c3d4e5f6-a7b8-9012-cdef-345678901234',
    opsAdmin01: 'd4e5f6a7-b8c9-0123-defa-456789012345',
  },

  // ── Courses ───────────────────────────────────────────────────
  courses: {
    retreat:    'c1r2e3t4-r5e6-7890-cret-re1234567890',
    cohortK12:  'c2o3h4o5-r6t7-8901-coho-rt2345678901',
    onDemand:   'c1d2e3f4-a5b6-7890-cdef-ab1234567890',
    coaching6m: 'c4o5a6c7-h8i9-0123-coac-hi4567890123',
    kmtn:       'c5o6m7p8-l9e0-1234-comp-le5678901234',
    tdpct:      'c1p2r3o4-g5r6-7890-prog-ra1234567890',
    metacog1:   'c2m3e4t5-a6c7-8901-meta-co2345678901',
    khaiMo:     'c3k4h5a6-i7m8-9012-khai-mo3456789012',
  },

  // ── Enrollments ───────────────────────────────────────────────
  enrollments: {
    l01Retreat:    'e1f2a3b4-c5d6-7890-efab-cd1234567890',
    l01CohortK12:  'e2f3a4b5-c6d7-8901-efab-de2345678901',
    l01OnDemand:   'e3f4a5b6-c7d8-9012-efab-ef3456789012',
    l01Coaching:   'e4f5a6b7-c8d9-0123-efab-f04567890123',
    l02Kmtn:       'e5f6a7b8-c9d0-1234-efab-015678901234',
  },

  // ── Lessons ───────────────────────────────────────────────────
  lessons: {
    lesson01: 'l1e2s3s4-o5n6-7890-less-on1234567890',
    lesson02: 'l2e3s4s5-o6n7-8901-less-on2345678901',
    lesson03: 'l3e4s5s6-o7n8-9012-less-on3456789012',
  },

  // ── Sessions ──────────────────────────────────────────────────
  sessions: {
    liveClass01: 's1e2s3s4-i5o6-7890-sess-io1234567890',
    coaching04:  's2e3s4s5-i6o7-8901-sess-io2345678901',
    workshop01:  's3e4s5s6-i7o8-9012-sess-io3456789012',
    coaching04b: 's1e2s3s4-i5o6-7890-sess-io1234567891',
  },

  // ── Assignments ───────────────────────────────────────────────
  assignments: {
    nhatKy6:    'a1s2s3i4-g5n6-7890-assi-gn1234567890',
    caseStudy:  'a2s3s4i5-g6n7-8901-assi-gn2345678901',
    kiemTra3:   'a3s4s5i6-g7n8-9012-assi-gn3456789012',
  },

  // ── Payments ─────────────────────────────────────────────────
  payments: {
    retreatDot2:    'p1a2y3m4-e5n6-7890-paym-en1234567890',
    cohortK12Paid:  'p2a3y4m5-e6n7-8901-paym-en2345678901',
    coaching6mPaid: 'p3a4y5m6-e7n8-9012-paym-en3456789012',
    kmtnPaid:       'p4a5y6m7-e8n9-0123-paym-en4567890123',
  },

  // ── Notifications ─────────────────────────────────────────────
  notifications: {
    paymentDue:      'n1o2t3i4-f5i6-7890-noti-fi1234567890',
    assignmentDue:   'n2o3t4i5-f6i7-8901-noti-fi2345678901',
    scheduleRemind:  'n3o4t5i6-f7i8-9012-noti-fi3456789012',
  },

  // ── Certificates ──────────────────────────────────────────────
  certificates: {
    cert01: 'c1e2r3t4-i5f6-7890-cert-if1234567890',
    cert02: 'c2e3r4t5-i6f7-8901-cert-if2345678901',
    cert03: 'c3e4r5t6-i7f8-9012-cert-if3456789012',
    cert04: 'c4e5r6t7-i8f9-0123-cert-if4567890123',
    cert05: 'c5e6r7t8-i9f0-1234-cert-if5678901234',
  },

  // ── Lesson progress ───────────────────────────────────────────
  progress: {
    l01lesson01: 'p1r2o3g4-r5e6-7890-prog-re1234567890',
  },

  // ── Notes ────────────────────────────────────────────────────
  notes: {
    note01: 'n1o2t3e4-l5e6-7890-note-le1234567890',
    note02: 'n2o3t4e5-l6e7-8901-note-le2345678901',
  },

  // ── Materials ─────────────────────────────────────────────────
  materials: {
    mat01: 'm1a2t3e4-r5i6-7890-mate-ri1234567890',
    mat02: 'm2a3t4e5-r6i7-8901-mate-ri2345678901',
    mat03: 'm3a4t5e6-r7i8-9012-mate-ri3456789012',
  },

  // ── Coaching sessions ─────────────────────────────────────────
  coachingSessions: {
    session01: 'cs01e2s3-s4i5-o6n7-coas-es1234567890',
    session02: 'cs02e3s4-s5i6-o7n8-coas-es2345678901',
    session03: 'cs03e4s5-s6i7-o8n9-coas-es3456789012',
    session04: 'cs04e5s6-s7i8-o9n0-coas-es4567890123',
  },
} as const
