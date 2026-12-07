import { describe, expect, it } from 'vitest';
import { getActiveNavTo, navItems } from './navigation';

describe('getActiveNavTo', () => {
  it('excludes the About section anchor from header navigation', () => {
    expect(navItems.some((item) => item.id === 'about')).toBe(false);
    expect(navItems.map((item) => item.id)).toEqual([
      'home',
      'team',
      'projects',
      'insights',
    ]);
  });
  it('marks Home on the root path', () => {
    expect(getActiveNavTo(navItems, '/', '')).toBe('/');
    expect(getActiveNavTo(navItems, '/', '#team')).toBe('/');
  });
  it('prioritizes matching hash links when provided', () => {
    const withHash = [...navItems, { id: 'about' as const, to: '/#about' }];
    expect(getActiveNavTo(withHash, '/', '#about')).toBe('/#about');
  });
  it('matches nested routes to their section', () => {
    expect(getActiveNavTo(navItems, '/team/arman-gholamali', '')).toBe('/team');
    expect(getActiveNavTo(navItems, '/blog/some-post', '')).toBe('/blog');
  });
  it('returns undefined for unknown routes', () => {
    expect(getActiveNavTo(navItems, '/nope', '')).toBeUndefined();
  });
});
