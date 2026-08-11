import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { compareCountryPrefixes, getTextKeyParts } from './text-key-prefixes';

function compareTextKeys(firstKey: string, secondKey: string) {
  const first = getTextKeyParts(firstKey);
  const second = getTextKeyParts(secondKey);
  const normalizedKeyComparison = first.normalizedKey.localeCompare(second.normalizedKey);

  if (normalizedKeyComparison !== 0) return normalizedKeyComparison;

  const prefixComparison = compareCountryPrefixes(first.countryPrefix, second.countryPrefix);
  if (prefixComparison !== 0) return prefixComparison;

  return firstKey.localeCompare(secondKey);
}

export async function sortTextKeys(inputPath: string): Promise<void> {
  const resolvedPath = resolve(inputPath);
  const texts = JSON.parse(await readFile(resolvedPath, 'utf8')) as Record<string, unknown>;
  const sortedTexts = Object.fromEntries(
    Object.entries(texts).sort(([firstKey], [secondKey]) => compareTextKeys(firstKey, secondKey)),
  );

  await writeFile(resolvedPath, `${JSON.stringify(sortedTexts, null, 2)}\n`);
}