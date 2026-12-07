// The menu bar has less space than the Dock, which caps its badge at 999+.
const MAX_TRAY_BADGE_COUNT = 99;

export function formatTrayTitle(
  unreadCount: number | null | undefined,
  showUnreadCount: boolean,
  trayIconStyle: string
): string {
  // The 'none' style mirrors the unread indicator policy in system-tray-icon-store.ts.
  if (
    !showUnreadCount ||
    trayIconStyle === 'none' ||
    unreadCount == null ||
    !Number.isFinite(unreadCount) ||
    unreadCount <= 0
  ) {
    return '';
  }

  const count = Math.floor(unreadCount);
  if (count <= 0) {
    return '';
  }
  const text = count > MAX_TRAY_BADGE_COUNT ? `${MAX_TRAY_BADGE_COUNT}+` : String(count);
  return ` ${text}`;
}
