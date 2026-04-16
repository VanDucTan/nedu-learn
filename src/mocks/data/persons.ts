// src/mocks/data/persons.ts
// Dùng chung cho mọi handler trong portal learn-nedu.

export type Role = 'learner' | 'ops_admin' | 'founder'

export interface MockStudent {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  roles: Role[]
  primary_role: Role
  enrolled_at: string           // ISO 8601 UTC
  noi_status?: 'invited' | 'active' | 'rebuilding' | null
  consultant_name?: string
}

export const MOCK_PERSONS: MockStudent[] = [
  {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    email: 'learner-01@learn-nedu.vn',
    full_name: 'Learner 01',
    roles: ['learner'],
    primary_role: 'learner',
    enrolled_at: '2026-01-10T00:00:00.000Z',
    noi_status: 'active',
    consultant_name: 'Consultant 01',
  },
  {
    id: 'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    email: 'learner-02@learn-nedu.vn',
    full_name: 'Learner 02',
    roles: ['learner'],
    primary_role: 'learner',
    enrolled_at: '2026-02-15T00:00:00.000Z',
    noi_status: 'rebuilding',
    consultant_name: 'Consultant 02',
  },
  {
    id: 'c3d4e5f6-a7b8-9012-cdef-345678901234',
    email: 'learner-03@learn-nedu.vn',
    full_name: 'Learner 03',
    roles: ['learner'],
    primary_role: 'learner',
    enrolled_at: '2026-03-01T00:00:00.000Z',
    noi_status: null,
  },
  {
    id: 'd4e5f6a7-b8c9-0123-defa-456789012345',
    email: 'ops-admin-01@learn-nedu.vn',
    full_name: 'Ops Admin 01',
    roles: ['ops_admin'],
    primary_role: 'ops_admin',
    enrolled_at: '2025-06-01T00:00:00.000Z',
  },
]
