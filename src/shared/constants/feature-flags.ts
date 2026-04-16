// src/shared/constants/feature-flags.ts
// Thêm flag khi cần — default false. Xoá flag khi feature đã ship stable.
// Mỗi flag phải có comment: lý do tồn tại + DRI (tên người thật) + ngày dự kiến bỏ.
export const FLAGS = {
  // Ví dụ:
  // ENABLE_METAPHYSICAL_EXPORT: false,  // DRI: Tân · Ship khi BE R2 presign stable · Q2 2026
} as const
