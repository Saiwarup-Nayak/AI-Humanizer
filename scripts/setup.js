import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const envPath = resolve(root, '.env');
if (!existsSync(envPath)) {
  let content = readFileSync(resolve(root, '.env.example'), 'utf8');
  content = content.replace('replace-with-at-least-32-random-characters', randomBytes(32).toString('hex'));
  copyFileSync(resolve(root, '.env.example'), envPath);
  const { writeFileSync } = await import('node:fs');
  writeFileSync(envPath, content, { flag: 'w' });
  console.log('Created .env with a random n8n encryption key.');
} else console.log('.env already exists; it was not changed.');
mkdirSync(resolve(root, '.n8n-data'), { recursive: true });
console.log('Setup complete. Add API credentials/resource IDs, then run npm run start.');
