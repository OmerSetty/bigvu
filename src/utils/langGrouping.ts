import type { Lang } from "../api/listLanguages";

export const normalizeCode = (c: string) => {
  const code = c.toLowerCase();
  if (code === "iw") return "he";
  return code;
};

export const baseOf = (code: string) => normalizeCode(code).split("-")[0];

export function groupByBase(langs: Lang[]) {
  const groups: Record<string, Lang[]> = {};
  langs.forEach((l) => {
    const base = baseOf(l.code);
    (groups[base] ||= []).push({ ...l, code: normalizeCode(l.code) });
  });
  
  Object.values(groups).forEach((arr) =>
    arr.sort((a, b) => a.language.localeCompare(b.language))
  );
  return groups;
}

// “Display name” for a parent (Chinese, Portuguese, etc.)
export function parentLabelForGroup(group: Lang[]): string {
  // Use the common part of the first item, strip parentheses suffix if present
  const name = group[0].language;
  const idx = name.indexOf(" (");
  return idx >= 0 ? name.slice(0, idx) : name;
}
