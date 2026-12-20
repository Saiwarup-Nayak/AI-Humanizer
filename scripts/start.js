import 'dotenv/config';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const projectRoot = resolve(import.meta.dirname, '..');
process.env.N8N_USER_FOLDER ||= resolve(projectRoot, '.n8n-data');
process.env.GENERIC_TIMEZONE ||= 'Asia/Kolkata';
process.env.TZ ||= 'Asia/Kolkata';
process.env.N8N_BLOCK_ENV_ACCESS_IN_NODE ||= 'false';
mkdirSync(process.env.N8N_USER_FOLDER, { recursive: true });
const executable = process.platform === 'win32' ? 'n8n.cmd' : 'n8n';
const child = spawn(resolve(projectRoot, 'node_modules', '.bin', executable), ['start'], { cwd: projectRoot, stdio: 'inherit', env: process.env, shell: false });
child.on('error', (error) => { console.error(`Unable to start n8n: ${error.message}`); process.exitCode = 1; });
child.on('exit', (code) => { process.exitCode = code ?? 1; });
