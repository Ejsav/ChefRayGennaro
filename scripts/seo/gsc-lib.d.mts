// Types for scripts/seo/gsc-lib.mjs, so the TypeScript tests can import it.

export type Row = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number };
export type Keyword = { cluster: string; query: string; [column: string]: string };
export type Window = { startDate: string; endDate: string };
export type Totals = { clicks: number; impressions: number; ctr: number; position: number | null };
export type Mapping = { cluster: string | null; keyword: string | null; match: "exact" | "contains" | null };
export type Inspection = { url: string; verdict: string; coverage?: string | null; lastCrawl?: string | null; flags: string[] };

export const DATA_DELAY_DAYS: number;
export function normalize(q: string): string;
export function parseCsv(text: string): Record<string, string>[];
export function toCsv(records: Record<string, unknown>[], columns: string[]): string;
export function mapQuery(query: string, keywords: { cluster: string; query: string }[]): Mapping;
export function windows(today: string, days: number): { current: Window; previous: Window };
export function totals(rows: Row[]): Totals;
export function byCluster(queryRows: Row[], keywords: { cluster: string; query: string }[]): (Totals & { cluster: string; queries: number; top: (Row & { query: string })[] })[];
export function strikingDistance(rows: Row[], opts?: { minImpressions?: number }): { query: string; page: string; clicks: number; impressions: number; position: number }[];
export function unclickedPageOne(rows: Row[], opts?: { minImpressions?: number }): { query: string; page: string; impressions: number; position: number }[];
export function change(now: number, before: number): number | null;
export function inspectionFlags(url: string, result: unknown): Inspection;
export function renderMarkdown(report: Record<string, unknown>): string;
