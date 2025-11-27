export type RegexMatch = {
  index: number;
  text: string;
  start: number;
  end: number;
  groups: string[];
};

const allowedFlags = new Set(["g", "i", "m", "u"]);

export function normalizeFlags(flags: string): string {
  const unique: string[] = [];
  for (const char of flags) {
    if (allowedFlags.has(char) && !unique.includes(char)) {
      unique.push(char);
    }
  }
  return unique.join("");
}

export function createRegExp(pattern: string, flags: string) {
  try {
    const normalized = normalizeFlags(flags);
    return { regex: new RegExp(pattern, normalized), appliedFlags: normalized };
  } catch (error) {
    return {
      error: (error as Error).message,
      appliedFlags: normalizeFlags(flags),
    };
  }
}

export function findMatches(
  pattern: string,
  flags: string,
  text: string,
): { matches: RegexMatch[]; error?: string; appliedFlags: string } {
  const { regex, error, appliedFlags } = createRegExp(pattern, flags);
  if (!regex) {
    return { matches: [], error, appliedFlags };
  }

  const matches: RegexMatch[] = [];

  if (regex.global) {
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      matches.push({
        index: matches.length,
        text: match[0] ?? "",
        start: match.index,
        end: match.index + (match[0]?.length ?? 0),
        groups: match.slice(1),
      });

      if (match[0] === "") {
        regex.lastIndex += 1;
      }
    }
  } else {
    const match = regex.exec(text);
    if (match) {
      matches.push({
        index: 0,
        text: match[0] ?? "",
        start: match.index,
        end: match.index + (match[0]?.length ?? 0),
        groups: match.slice(1),
      });
    }
  }

  return { matches, appliedFlags };
}
