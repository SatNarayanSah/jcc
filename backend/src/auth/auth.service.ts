import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { hash, verify } from '@node-rs/argon2';
import { Injectable } from '@nestjs/common';
import { DataSource, IsNull } from 'typeorm';
import { ApiError } from '../common/errors.js';
import { config } from '../config.js';
import { Admin, Session } from '../entities.js';

// OWASP baseline. The library default algorithm is Argon2id.
const ARGON2 = { memoryCost: 19_456, timeCost: 2, parallelism: 1 };
const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

export const normalizeEmail = (email: string) => email.trim().toLowerCase();
export const hashPassword = (password: string) => hash(password, ARGON2);

/** Derived from the session secret, so it needs no storage and dies with the session. */
export const csrfTokenFor = (token: string) => sha256(`csrf:${token}`);

export function csrfMatches(token: string, supplied: unknown): boolean {
  if (typeof supplied !== 'string') return false;
  const expected = Buffer.from(csrfTokenFor(token));
  const actual = Buffer.from(supplied);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

@Injectable()
export class AuthService {
  /** Verified against when the account does not exist, so timing does not reveal accounts. */
  private readonly decoyHash = hashPassword(randomBytes(16).toString('hex'));

  constructor(private readonly db: DataSource) {}

  async login(email: string, password: string, previousToken?: string) {
    const admin = await this.db.getRepository(Admin).findOneBy({ email: normalizeEmail(email) });
    const matches = await verify(admin?.passwordHash ?? (await this.decoyHash), password);
    if (!admin?.active || !matches) {
      throw new ApiError(401, 'invalid_credentials', 'The email or password is incorrect.');
    }
    if (previousToken) await this.revoke(previousToken);
    const token = randomBytes(32).toString('base64url');
    const session = this.db.getRepository(Session).create({
      adminId: admin.id,
      tokenHash: sha256(token),
      expiresAt: new Date(Date.now() + config.sessionHours * 3_600_000),
      revokedAt: null,
    });
    await this.db.getRepository(Session).save(session);
    return { admin, token, expiresAt: session.expiresAt };
  }

  async findAdmin(token: string | undefined): Promise<Admin | null> {
    if (!token) return null;
    const session = await this.db.getRepository(Session).findOne({
      where: { tokenHash: sha256(token), revokedAt: IsNull() },
      relations: { admin: true },
    });
    return session && session.expiresAt > new Date() && session.admin.active ? session.admin : null;
  }

  async revoke(token: string): Promise<void> {
    await this.db.getRepository(Session).update({ tokenHash: sha256(token) }, { revokedAt: new Date() });
  }
}
