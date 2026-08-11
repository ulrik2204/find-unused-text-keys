const twoLetterPrefixPattern = /^([a-z]{2})\.(.*)$/i;

export function getTextKeyParts(key: string) {
  const match = key.match(twoLetterPrefixPattern);

  return {
    countryPrefix: match?.[1].toLowerCase() ?? '',
    normalizedKey: match?.[2] ?? key,
  };
}

export function compareCountryPrefixes(firstPrefix: string, secondPrefix: string): number {
  if (!firstPrefix) return secondPrefix ? -1 : 0;
  if (!secondPrefix) return 1;

  return firstPrefix.localeCompare(secondPrefix);
}

export function hasTwoLetterPrefix(key: string): boolean {
  return twoLetterPrefixPattern.test(key);
}