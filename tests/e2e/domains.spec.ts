import { expect, test } from "@playwright/test";
import http from "node:http";

// Retired addresses (lib/domains.ts, middleware.ts). The test server plays both
// parts: requests carry the legacy Host header, and LEGACY_REDIRECT_ORIGIN
// points redirects at a placeholder origin, and LEGACY_API_ORIGIN points the
// inquiry proxy back at the test server (playwright.config.ts).

const PORT = 3200;
const LEGACY = "chef-ray-gennaro-mixr.vercel.app";

function send(path: string, opts: { host?: string; method?: string; body?: string } = {}) {
  return new Promise<{ status: number; location?: string; body: string }>((resolve, reject) => {
    const req = http.request(
      { host: "localhost", port: PORT, path, method: opts.method ?? "GET", headers: { host: opts.host ?? `localhost:${PORT}`, ...(opts.body ? { "content-type": "application/json" } : {}) } },
      (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => resolve({ status: res.statusCode ?? 0, location: res.headers.location, body }));
      },
    );
    req.on("error", reject);
    req.end(opts.body);
  });
}

test.describe("legacy address", () => {
  test("pages answer with a permanent redirect that keeps the path and query", async () => {
    const page = await send("/experiences?utm_source=old-link&x=1", { host: LEGACY });
    expect(page.status).toBe(308);
    expect(page.location).toBe("https://official.example/experiences?utm_source=old-link&x=1");

    const home = await send("/", { host: LEGACY });
    expect(home.status).toBe(308);
    expect(home.location).toBe("https://official.example/");
  });

  test("an inquiry posted to the old address reaches the official pipeline instead of redirecting", async () => {
    // An empty body is refused by the inquiry route itself (422), which proves
    // the request was passed through rather than redirected or dropped.
    const res = await send("/api/inquire", { host: LEGACY, method: "POST", body: "{}" });
    expect(res.status).not.toBe(308);
    expect(res.status).toBe(422);
    expect(JSON.parse(res.body).ok).toBe(false);
  });

  test("other API routes are not served on the old address", async () => {
    expect((await send("/api/cron/leads", { host: LEGACY })).status).toBe(404);
  });

  test("the official address is untouched", async () => {
    const res = await send("/");
    expect(res.status).toBe(200);
    expect(res.location).toBeUndefined();
  });
});

// The project's own vercel.app address serves the same production deployment:
// its pages redirect to the official address so each page has one address,
// while /api stays reachable there (the legacy proxy and Vercel Cron).
test.describe("duplicate production address", () => {
  const DUPLICATE = "chef-ray-gennaro.vercel.app";

  test("pages, robots.txt and the sitemap answer with a permanent redirect to the official address", async () => {
    for (const path of ["/", "/chef?utm_source=x", "/robots.txt", "/sitemap.xml"]) {
      const res = await send(path, { host: DUPLICATE });
      expect(res.status, path).toBe(308);
      expect(res.location, path).toBe(`https://official.example${path}`);
    }
  });

  test("the API is not redirected", async () => {
    const res = await send("/api/inquire", { host: DUPLICATE, method: "POST", body: "{}" });
    expect(res.status).toBe(422);
  });
});
