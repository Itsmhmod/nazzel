import { AppError } from '@nazzel/domain/errors.js';

export class SemVer {
  constructor(
    public major: number,
    public minor: number,
    public patch: number,
    public prerelease: string[] = [],
    public buildMetadata: string[] = [],
  ) {}

  static parse(versionString: string): SemVer {
    // Strip leading v/V if present (common practice, although strict semver forbids it,
    // in our environment tags often have a 'v')
    const raw = versionString.trim().replace(/^[vV]/, '');

    // Strict SemVer Regex: https://semver.org/#is-there-a-suggested-regular-expression-regex-to-check-a-semver-string
    const semverRegex =
      /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

    const match = raw.match(semverRegex);
    if (!match) {
      throw AppError.from(
        'PROCESS_CRASH',
        new Error(`Malformed semantic version: ${versionString}`),
      );
    }

    const major = parseInt(match[1] as string, 10);
    const minor = parseInt(match[2] as string, 10);
    const patch = parseInt(match[3] as string, 10);

    const prereleaseStr = match[4];
    const buildStr = match[5];

    const prerelease = prereleaseStr ? prereleaseStr.split('.') : [];
    const buildMetadata = buildStr ? buildStr.split('.') : [];

    return new SemVer(major, minor, patch, prerelease, buildMetadata);
  }

  isPrerelease(): boolean {
    return this.prerelease.length > 0;
  }

  compare(other: SemVer): number {
    if (this.major !== other.major) {
      return this.major - other.major;
    }
    if (this.minor !== other.minor) {
      return this.minor - other.minor;
    }
    if (this.patch !== other.patch) {
      return this.patch - other.patch;
    }

    // Prerelease comparison
    if (this.isPrerelease() && !other.isPrerelease()) {
      return -1;
    }
    if (!this.isPrerelease() && other.isPrerelease()) {
      return 1;
    }
    if (this.isPrerelease() && other.isPrerelease()) {
      const len = Math.max(this.prerelease.length, other.prerelease.length);
      for (let i = 0; i < len; i++) {
        const p1 = this.prerelease[i];
        const p2 = other.prerelease[i];
        if (p1 === undefined) {
          return -1;
        }
        if (p2 === undefined) {
          return 1;
        }
        if (p1 === p2) {
          continue;
        }

        const isNum1 = /^[0-9]+$/.test(p1);
        const isNum2 = /^[0-9]+$/.test(p2);

        if (isNum1 && isNum2) {
          const diff = parseInt(p1, 10) - parseInt(p2, 10);
          if (diff !== 0) {
            return diff > 0 ? 1 : -1;
          }
          continue;
        }
        if (isNum1 && !isNum2) {
          return -1;
        }
        if (!isNum1 && isNum2) {
          return 1;
        }

        const cmp = p1.localeCompare(p2);
        if (cmp !== 0) {
          return cmp > 0 ? 1 : -1;
        }
      }
    }

    // Build metadata is ignored in precedence comparison according to SemVer spec
    return 0;
  }

  toString(): string {
    let base = `${this.major}.${this.minor}.${this.patch}`;
    if (this.prerelease.length > 0) {
      base += `-${this.prerelease.join('.')}`;
    }
    if (this.buildMetadata.length > 0) {
      base += `+${this.buildMetadata.join('.')}`;
    }
    return base;
  }
}
