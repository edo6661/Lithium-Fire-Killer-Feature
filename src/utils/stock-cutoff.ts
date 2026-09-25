/**
 * Aturan stok web Arkiv:
 * - AVAILABLE jika quantityRemaining > 0 (atau unknown)
 * - SOLD_OUT jika quantityRemaining <= 0
 *
 * Cutoff tanggal (sebelumnya 2026-09-11T23:59:00+07:00) sudah dinonaktifkan.
 * Penjualan online tetap dibuka selama stok web masih ada.
 * OFFLINE_ONLY tetap ada di tipe untuk kompatibilitas API/UI lama, tapi
 * tidak lagi di-return dari helper ini.
 */
export type ArkivWebPurchaseState = "AVAILABLE" | "OFFLINE_ONLY" | "SOLD_OUT";

export function getArkivWebPurchaseState(
  quantityRemaining: number | null | undefined,
  _now: Date = new Date(),
): ArkivWebPurchaseState {
  if (quantityRemaining != null && quantityRemaining <= 0) {
    return "SOLD_OUT";
  }
  return "AVAILABLE";
}

export function isArkivWebSoldOut(
  quantityRemaining: number | null | undefined,
  now: Date = new Date(),
): boolean {
  return getArkivWebPurchaseState(quantityRemaining, now) !== "AVAILABLE";
}
