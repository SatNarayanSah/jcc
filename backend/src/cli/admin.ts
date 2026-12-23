import 'reflect-metadata';
import { createInterface } from 'node:readline/promises';
import { isEmail } from 'class-validator';
import { IsNull } from 'typeorm';
import { hashPassword, normalizeEmail } from '../auth/auth.service.js';
import { createDataSource } from '../data-source.js';
import { Admin, Session } from '../entities.js';

/** Reads a line without showing it. */
function askHidden(question: string): Promise<string> {
  const { stdin, stdout } = process;
  return new Promise((resolve) => {
    stdout.write(question);
    stdin.setRawMode(true);
    stdin.setEncoding('utf8');
    stdin.resume();
    let value = '';
    const onData = (chunk: string) => {
      for (const char of chunk) {
        if (char === '\u0003') {
          stdin.setRawMode(false);
          stdout.write('\n');
          process.exit(130);
        }
        if (char === '\r' || char === '\n') {
          stdin.off('data', onData);
          stdin.setRawMode(false);
          stdin.pause();
          stdout.write('\n');
          return resolve(value);
        }
        if (char === '\u007f' || char === '\b') value = [...value].slice(0, -1).join('');
        else if (char >= ' ') value += char;
      }
    };
    stdin.on('data', onData);
  });
}

async function run(action: string | undefined) {
  if (action !== 'create' && action !== 'reset-password') {
    throw new Error('Usage: npm run admin -- create | reset-password');
  }
  if (!process.stdin.isTTY) throw new Error('Run this in an interactive terminal so the password stays hidden.');

  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  const email = normalizeEmail(await prompt.question('Admin email: '));
  prompt.close();
  if (!isEmail(email)) throw new Error('That is not a valid email address.');

  const db = await createDataSource().initialize();
  try {
    const admins = db.getRepository(Admin);
    const existing = await admins.findOneBy({ email });
    if (action === 'create' && existing) throw new Error('This admin already exists. Use reset-password instead.');
    if (action === 'reset-password' && !existing) throw new Error('No admin has this email.');

    const password = await askHidden('New password (12 characters or more, hidden): ');
    if (password.length < 12 || password.length > 200) throw new Error('Use 12 to 200 characters.');
    if (password !== (await askHidden('Repeat the password: '))) throw new Error('The passwords do not match.');

    const admin = existing ?? admins.create({ email, active: true });
    admin.passwordHash = await hashPassword(password);
    await admins.save(admin);
    await db.getRepository(Session).update({ adminId: admin.id, revokedAt: IsNull() }, { revokedAt: new Date() });
    console.log(existing ? 'Password changed. Existing sessions were signed out.' : 'Admin created. Sign in at /admin/login.');
  } finally {
    await db.destroy();
  }
}

run(process.argv[2]).catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
}).finally(() => process.exit()); // The open keyboard input would otherwise keep the process alive.
