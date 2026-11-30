import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export async function mergeTextKeys(preferredPath: string, oldPath: string): Promise<void> {
  const resolvedPreferredPath = resolve(preferredPath);
  const resolvedOldPath = resolve(oldPath);
  const preferred = JSON.parse(await readFile(resolvedPreferredPath, 'utf8')) as Record<string, unknown>;
  const old = JSON.parse(await readFile(resolvedOldPath, 'utf8')) as Record<string, unknown>;

  const merged = { ...old, ...preferred };
  await writeFile(resolvedOldPath, `${JSON.stringify(merged, null, 2)}\n`);
}