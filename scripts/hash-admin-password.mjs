// scripts/hash-admin-password.mjs
import { pbkdf2Sync, randomBytes } from 'node:crypto';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const ITERATIONS = 100_000;
const KEY_LENGTH_BYTES = 32;
const DIGEST = 'sha256';

async function getPassword() {
  const arg = process.argv[2];
  if (arg && arg.length > 0) {
    return arg;
  }

  const rl = readline.createInterface({ input, output });
  try {
    const pw = await rl.question('Enter admin password to hash: ');
    if (!pw || pw.trim().length === 0) {
      throw new Error('Password cannot be empty.');
    }
    return pw;
  } finally {
    rl.close();
  }
}

const password = await getPassword();
const saltHex = randomBytes(16).toString('hex');
const hashHex = pbkdf2Sync(
  password,
  Buffer.from(saltHex, 'hex'),
  ITERATIONS,
  KEY_LENGTH_BYTES,
  DIGEST
).toString('hex');

console.log('\nAdd these lines to your local .env file and GitHub Repository Variables');
console.log('(Settings -> Secrets and variables -> Actions -> Variables):\n');
console.log(`PUBLIC_ADMIN_PW_SALT=${saltHex}`);
console.log(`PUBLIC_ADMIN_PW_HASH=${hashHex}\n`);
