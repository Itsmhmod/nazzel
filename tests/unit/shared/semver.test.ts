import { describe, it, expect } from 'vitest';
import { SemVer } from '../../../src/shared/semver.js';
import { AppError } from '../../../src/domain/errors.js';

describe('SemVer', () => {
  it('parses valid normal versions', () => {
    const v = SemVer.parse('1.2.3');
    expect(v.major).toBe(1);
    expect(v.minor).toBe(2);
    expect(v.patch).toBe(3);
    expect(v.isPrerelease()).toBe(false);
  });

  it('parses prereleases', () => {
    const v = SemVer.parse('1.2.3-alpha.1');
    expect(v.isPrerelease()).toBe(true);
    expect(v.prerelease).toEqual(['alpha', '1']);
  });

  it('parses build metadata', () => {
    const v = SemVer.parse('1.2.3+build.456');
    expect(v.buildMetadata).toEqual(['build', '456']);
  });

  it('rejects invalid versions', () => {
    expect(() => SemVer.parse('1.2')).toThrow(AppError);
    expect(() => SemVer.parse('1.2.3.4')).toThrow(AppError);
    expect(() => SemVer.parse('1.02.3')).toThrow(AppError);
    expect(() => SemVer.parse('invalid')).toThrow(AppError);
    expect(() => SemVer.parse('1.2.3-')).toThrow(AppError);
  });

  it('rejects malformed versions without silencing', () => {
    // Cannot be silently converted to 0.0.0
    expect(() => SemVer.parse('abc')).toThrowError('Malformed semantic version: abc');
  });

  it('strips leading v/V', () => {
    const v = SemVer.parse('v1.2.3');
    expect(v.major).toBe(1);
    expect(v.minor).toBe(2);
    expect(v.patch).toBe(3);
  });

  it('compares correctly (same version)', () => {
    const v1 = SemVer.parse('1.2.3');
    const v2 = SemVer.parse('1.2.3');
    expect(v1.compare(v2)).toBe(0);
  });

  it('compares correctly (upgrade)', () => {
    const v1 = SemVer.parse('1.2.3');
    const v2 = SemVer.parse('1.2.4');
    expect(v1.compare(v2)).toBe(-1);
    expect(v2.compare(v1)).toBe(1);
  });

  it('compares correctly (downgrade)', () => {
    const v1 = SemVer.parse('2.0.0');
    const v2 = SemVer.parse('1.9.9');
    expect(v1.compare(v2)).toBe(1);
    expect(v2.compare(v1)).toBe(-1);
  });

  it('compares correctly (prerelease vs stable)', () => {
    const v1 = SemVer.parse('1.2.3-alpha');
    const v2 = SemVer.parse('1.2.3');
    // Pre-release has lower precedence than stable
    expect(v1.compare(v2)).toBe(-1);
    expect(v2.compare(v1)).toBe(1);
  });

  it('compares correctly (prerelease precedence)', () => {
    const v1 = SemVer.parse('1.2.3-alpha');
    const v2 = SemVer.parse('1.2.3-beta');
    expect(v1.compare(v2)).toBe(-1); // alpha < beta

    const v3 = SemVer.parse('1.2.3-alpha.1');
    const v4 = SemVer.parse('1.2.3-alpha.2');
    expect(v3.compare(v4)).toBe(-1); // 1 < 2

    // Numeric identifiers are compared numerically
    const v5 = SemVer.parse('1.2.3-alpha.2');
    const v6 = SemVer.parse('1.2.3-alpha.10');
    expect(v5.compare(v6)).toBe(-1); // 2 < 10
  });

  it('ignores build metadata during comparison', () => {
    const v1 = SemVer.parse('1.2.3+001');
    const v2 = SemVer.parse('1.2.3+20130313144700');
    expect(v1.compare(v2)).toBe(0);
  });
});
