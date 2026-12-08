import { formatTrayTitle } from '../src/browser/tray-title';

describe('formatTrayTitle', () => {
  it('formats the unread count without leading padding', () => {
    expect(formatTrayTitle(3, true, 'blue')).toBe('3');
    expect(formatTrayTitle(99, true, 'blue')).toBe('99');
    expect(formatTrayTitle(100, true, 'blue')).toBe('99+');
  });

  it('omits counts below one and invalid counts', () => {
    for (const count of [0, 0.5, -1, NaN]) {
      expect(formatTrayTitle(count, true, 'blue')).toBe('');
    }
  });

  it('omits the count when the count or tray icon is disabled', () => {
    expect(formatTrayTitle(3, false, 'blue')).toBe('');
    expect(formatTrayTitle(3, true, 'none')).toBe('');
  });
});
