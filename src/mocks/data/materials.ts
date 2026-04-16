// src/mocks/data/materials.ts

// Key = lesson_id
export const MOCK_MATERIALS: Record<string, object[]> = {
  'l1e2s3s4-o5n6-7890-less-on1234567890': [
    {
      material_id: 'm1a2t3e4-r5i6-7890-mate-ri1234567890',
      title: 'Workbook Module 4',
      material_type: 'workbook',
      file_size_bytes: 2048000,
      signed_url: 'https://mock-r2.nedu.vn/mock/workbook-m4.pdf?token=mock123',
      expires_at: new Date(Date.now() + 3600_000).toISOString(),
    },
    {
      material_id: 'm2a3t4e5-r6i7-8901-mate-ri2345678901',
      title: 'Bài đọc thêm: Thinking Fast and Slow',
      material_type: 'reading_link',
      external_url: 'https://example.com/reading-link',
    },
  ],
  'l2e3s4s5-o6n7-8901-less-on2345678901': [],
  'l3e4s5s6-o7n8-9012-less-on3456789012': [
    {
      material_id: 'm3a4t5e6-r7i8-9012-mate-ri3456789012',
      title: 'Slide bài giảng Module 4',
      material_type: 'slide',
      file_size_bytes: 5120000,
      signed_url: 'https://mock-r2.nedu.vn/mock/slide-m4.pdf?token=mock456',
      expires_at: new Date(Date.now() + 3600_000).toISOString(),
    },
  ],
}
