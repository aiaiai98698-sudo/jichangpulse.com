import fs from 'node:fs';
import path from 'node:path';

export interface CommandSpec {
  name: string;
  description: string;
  usage: string;
  inputs: string[];
  outputs: string[];
  dependencies: string[];
  exitCodes: Record<string, string>;
}

export function handleHelp(spec: CommandSpec, argv = process.argv.slice(2)): boolean {
  if (argv.includes('--help') || argv.includes('-h')) {
    console.log(`${spec.name} — ${spec.description}`);
    console.log(`\nUsage: ${spec.usage}`);
    console.log('\nInputs:');
    for (const i of spec.inputs) console.log(`  - ${i}`);
    console.log('\nOutputs:');
    for (const o of spec.outputs) console.log(`  - ${o}`);
    console.log('\nDependencies:');
    for (const d of spec.dependencies) console.log(`  - ${d}`);
    console.log('\nExit Codes:');
    for (const [code, desc] of Object.entries(spec.exitCodes)) {
      console.log(`  ${code}: ${desc}`);
    }
    return true;
  }
  return false;
}

export function ensureDir(dirPath: string): void {
  fs.mkdirSync(dirPath, { recursive: true });
}

export function writeJson(filePath: string, data: unknown): void {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf-8');
}

export function logCommandRun(entry: {
  command: string;
  exitCode: number;
  status: 'PASS' | 'FAIL' | 'BLOCKED' | 'NOT_RUN';
  summary: string;
  durationMs: number;
}): void {
  const logPath = path.resolve('private-data', 'command-logs.jsonl');
  ensureDir(path.dirname(logPath));
  const record = {
    timestamp: new Date().toISOString(),
    cwd: '.',
    nodeVersion: process.version,
    ...entry,
  };
  fs.appendFileSync(logPath, JSON.stringify(record) + '\n', 'utf-8');
}

export function resolveAttachmentsDir(argv = process.argv.slice(2)): string {
  const idx = argv.indexOf('--source');
  if (idx !== -1 && argv[idx + 1]) {
    return path.resolve(argv[idx + 1]);
  }
  if (process.env.ATTACHMENTS_DIR) {
    return path.resolve(process.env.ATTACHMENTS_DIR);
  }
  return path.resolve('..', '机场品牌信息');
}
