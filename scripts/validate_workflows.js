import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const files = ['P1-01_Main.json', 'P1-99_Error_Handler.json'];
let failed = false;
for (const file of files) {
  const path = resolve(root, 'workflows', file); let workflow;
  try { workflow = JSON.parse(readFileSync(path, 'utf8')); } catch (error) { console.error(`${file}: invalid JSON — ${error.message}`); failed = true; continue; }
  const names = new Set(workflow.nodes.map((node) => node.name));
  if (names.size !== workflow.nodes.length) { console.error(`${file}: duplicate node names`); failed = true; }
  for (const [source, groups] of Object.entries(workflow.connections ?? {})) {
    if (!names.has(source)) { console.error(`${file}: missing connection source ${source}`); failed = true; }
    for (const outputs of Object.values(groups)) for (const output of outputs) for (const link of output) if (!names.has(link.node)) { console.error(`${file}: ${source} points to missing ${link.node}`); failed = true; }
  }
  const incoming = new Set(); for (const groups of Object.values(workflow.connections ?? {})) for (const outputs of Object.values(groups)) for (const output of outputs) for (const link of output) incoming.add(link.node);
  const triggers = workflow.nodes.filter((n) => /Trigger$/.test(n.type));
  const disconnected = workflow.nodes.filter((n) => !incoming.has(n.name) && !triggers.includes(n));
  if (disconnected.length) { console.error(`${file}: disconnected nodes: ${disconnected.map((n) => n.name).join(', ')}`); failed = true; }
  if (workflow.active) { console.error(`${file}: exported workflow must be inactive until credentials are assigned`); failed = true; }
  console.log(`${file}: ${workflow.nodes.length} nodes, ${Object.keys(workflow.connections).length} connected sources`);
}
if (failed) process.exitCode = 1; else console.log('Workflow structural validation passed. Import/runtime validation still requires n8n 2.49.8 and configured credentials.');
