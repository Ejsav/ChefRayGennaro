import { EMAIL } from "@/lib/inquiry";

// LEADS_TO_EMAIL holds one or more addresses, separated by commas,
// semicolons or new lines. Each is trimmed and checked; duplicates (in any
// letter case) are dropped; anything that is not an address is reported, never
// silently sent to. "Name <address>" entries keep their name.

export type Recipients = { valid: string[]; invalid: string[] };

export function parseRecipients(raw: string | undefined | null): Recipients {
  const valid: string[] = [];
  const invalid: string[] = [];
  const seen = new Set<string>();
  for (const part of (raw ?? "").split(/[,;\n]+/)) {
    const entry = part.trim();
    if (!entry) continue;
    const named = entry.match(/^(.*?)\s*<([^<>]+)>$/);
    const address = (named ? named[2]! : entry).trim();
    if (!EMAIL.test(address)) {
      invalid.push(entry);
      continue;
    }
    const key = address.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const name = named?.[1]?.replace(/^"|"$/g, "").trim();
    valid.push(name && !/[\r\n<>"]/.test(name) ? `${name} <${address}>` : address);
  }
  return { valid, invalid };
}

/**
 * The sender. A bare address gets the business name in front of it, so the
 * office and the visitor see "Chef Ray Gennaro" rather than an address.
 */
export function parseSender(raw: string | undefined | null, name: string): string | null {
  const entry = (raw ?? "").trim();
  if (!entry) return null;
  const named = entry.match(/^(.*?)\s*<([^<>]+)>$/);
  const address = (named ? named[2]! : entry).trim();
  if (!EMAIL.test(address)) return null;
  const label = named?.[1]?.replace(/^"|"$/g, "").trim() || name;
  return /[\r\n<>"]/.test(label) ? address : `${label} <${address}>`;
}

/** Only the address part of "Name <address>". */
export const addressOf = (entry: string) => entry.match(/<([^<>]+)>$/)?.[1] ?? entry;
