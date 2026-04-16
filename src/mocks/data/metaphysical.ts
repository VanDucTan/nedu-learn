// src/mocks/data/metaphysical.ts
import { MOCK_PERSONS } from './persons'

export const MOCK_METAPHYSICAL: Record<string, object | null> = {
  [MOCK_PERSONS[0].id]: {
    student_id: MOCK_PERSONS[0].id,
    bazi_json: {
      day_master: 'Nhâm Thân',
      element: 'Thuỷ',
      year_2026_note: 'Năm Bính Ngọ — chu kỳ hành động mạnh mẽ.',
    },
    nsk_json: {
      star: '7 Kim',
      palace: 'Cung Đoài',
      note_2026: 'Sao 7 vào Cung 6: củng cố nền tảng.',
    },
    western_json: {
      sun_sign: 'Ma Kết',
      ascendant: 'Thiên Bình',
    },
    numerology_json: {
      life_path: 7,
      expression: 5,
    },
    tuvi_json: {
      main_star: 'Thiên Lương',
      period_note: '2025–2027 là vận học tập nở rộ.',
    },
    recommended_path_note: 'Metacognition → Thiết Kế Bản Thân → Tĩnh Tâm',
    updated_at: '2026-03-15T00:00:00.000Z',
  },
  [MOCK_PERSONS[1].id]: {
    student_id: MOCK_PERSONS[1].id,
    bazi_json: { day_master: 'Giáp Tý', element: 'Mộc' },
    updated_at: '2026-02-01T00:00:00.000Z',
  },
  [MOCK_PERSONS[2].id]: null,
}
