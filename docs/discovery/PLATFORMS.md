# Search & AI discovery platform register

Verified 2026-12-11. Machine-readable version: `docs/discovery/platforms.json`.

**Method.** Each entry rests on the vendor's own documentation, listed under *Sources*. In the research session the network policy refused direct fetches of the vendor hosts (Google, Microsoft/Bing, OpenAI, Anthropic, Perplexity, Apple, DuckDuckGo, Brave, Common Crawl, Meta, IndexNow). The official pages were therefore read through search-index excerpts of those pages, not opened directly. Vercel's documentation was read through Vercel's documentation search. Points that rest only on trade press are marked *(secondary)*, and points no source settled are marked *(unconfirmed)*. Re-read the official page before acting on either.

**Classification scale.** Every recommendation is labelled with one of these:

- **Doc**: officially documented requirement.
- **BP**: established best practice.
- **Emp**: empirically supported technique.
- **Exp**: experimental or unconfirmed.
- **Obs**: unsupported or obsolete.

## 1. The site as observed in production on 2026-12-11

- `robots.txt` contains `User-Agent: *`, `Allow: /`, `Disallow: /api/` and `Disallow: /invite/`, then `Host:` and `Sitemap:` lines. Every crawler named below is therefore allowed outside those two paths.
- `X-Robots-Tag: noindex` is sent only for `/api/*`. HTML pages carry no noindex.
- Requests to `/` sent with the user-agent strings of Googlebot, GPTBot, ClaudeBot, CCBot, meta-externalagent and PerplexityBot all returned **200**. The Vercel firewall applies no user-agent block. The test did not come from the vendors' IP ranges, so it does not show how Vercel treats verified-bot IPs (see §5).
- The production sitemap gives every URL the same `lastmod`: the build time. It also carries `priority` and `changefreq`. The working tree (uncommitted at the time of writing) already removes `Host`, `priority` and `changefreq` and moves to per-route `lastmod` dates.
- Structured data on the site: Person, ProfessionalService (with OfferCatalog), WebSite, Service, BreadcrumbList and FAQPage. `/llms.txt` is served. `BingSiteAuth.xml` is present.

**No legitimate crawler is blocked** by robots.txt, by response headers or by the user-agent test above. One exception was outside the scope of this check: the live Vercel firewall configuration. It was not read. Vercel's defaults allow these crawlers (§5).

## 2. Crawler policy matrix

"Respects robots" is the operator's own statement. Recommended policy is for this site.

| Token (robots.txt) | Operator | Purpose | Respects robots | Recommended policy |
|---|---|---|---|---|
| `Googlebot` | Google | Search indexing. Also the only path into AI Overviews and AI Mode | Yes | Allow |
| `Googlebot-Image` | Google | Images, Discover, logo and favicon features | Yes | Allow |
| `Googlebot-Video` | Google | Video features | Yes | Allow |
| `Storebot-Google` | Google | Shopping surfaces | Yes | Allow (irrelevant here) |
| `GoogleOther` (`-Image`, `-Video`) | Google | Generic product and research crawling; no product effect | Yes | Allow |
| `Google-InspectionTool` | Google | URL Inspection and Rich Results Test only | Yes | Allow (needed for testing) |
| `Google-Extended` | Google | Control token, not a crawler. Covers Gemini training **and** Gemini Apps / Vertex / Gemini API grounding | Yes | Allowed today; owner's decision (see §4) |
| `bingbot` | Microsoft | Search indexing. Feeds Bing, Copilot, Yahoo and most DuckDuckGo links | Yes | Allow |
| `adidxbot` | Microsoft | Ads landing-page checks | Yes | Allow |
| `DuckDuckBot` | DuckDuckGo | Search | Yes | Allow |
| `DuckAssistBot` | DuckDuckGo | AI answer retrieval; DuckDuckGo states the data is not used for training | Yes | Allow |
| (no own token) | Brave | Own index. Follows whatever applies to Googlebot | Via Googlebot rules | Allow (via Googlebot) |
| `OAI-SearchBot` | OpenAI | ChatGPT search results | Yes | Allow |
| `ChatGPT-User` | OpenAI | User-initiated fetch | "May not apply" | Allow |
| `GPTBot` | OpenAI | Training | Yes | Allowed today; owner's decision |
| `Claude-SearchBot` | Anthropic | Claude search indexing | Yes | Allow |
| `Claude-User` | Anthropic | User-initiated fetch | Yes (Anthropic says all its bots do) | Allow |
| `ClaudeBot` | Anthropic | Training | Yes | Allowed today; owner's decision |
| `PerplexityBot` | Perplexity | Perplexity search indexing; not used for foundation-model training | Yes (disputed by Cloudflare, 2025) | Allow |
| `Perplexity-User` | Perplexity | User-initiated fetch | Generally ignores | Allow |
| `Applebot` | Apple | Siri, Spotlight and Safari search | Yes; falls back to Googlebot rules if not named | Allow |
| `Applebot-Extended` | Apple | Control token: Apple foundation-model training | Yes | Allowed today; owner's decision |
| `CCBot` | Common Crawl | Open dataset, widely used for training | Yes (also honours Crawl-delay) | Allowed today; owner's decision |
| `meta-externalagent` | Meta | AI training and indexing | Yes | Allowed today; owner's decision |
| `meta-externalfetcher` | Meta | User-initiated fetch | May bypass | Allow |
| `facebookexternalhit` | Meta | Link previews when the site is shared | May bypass for integrity checks | Allow |

Verification methods by operator:

- **Google:** reverse and forward DNS to `googlebot.com`, `google.com` or `googleusercontent.com`, or the published JSON range files (`googlebot.json`, `special-crawlers.json`, `user-triggered-fetchers*.json`).
- **Bing:** reverse DNS to `*.search.msn.com`, Bing's Verify Bingbot tool, or `bing.com/toolbox/bingbot.json`.
- **OpenAI:** `openai.com/searchbot.json`, `gptbot.json` and `chatgpt-user.json`.
- **Perplexity:** `perplexity.com/perplexitybot.json` and `perplexity-user.json`.
- **Common Crawl:** reverse DNS, or `index.commoncrawl.org/ccbot.json`.
- **DuckDuckGo:** the IP list on its DuckDuckBot help page.
- **Apple:** reverse DNS, documented since 2024 *(details unconfirmed)*.
- **Anthropic:** none. It publishes no IP ranges and says its bots run on public-cloud IPs.
- **Brave:** none. It uses no distinct user-agent.

## 3. Shared-dependency map

```
Google index (Googlebot) ──► Google Search, Images, Discover
                          ├─► AI Overviews, AI Mode       (no separate crawler or token)
                          └─► Gemini grounding           (also gated by Google-Extended)
Googlebot robots rules    ──► Applebot (fallback when Applebot is not named), Brave crawler
Bing index (bingbot)      ──► Bing, Microsoft Copilot (grounds on Bing search),
                              Yahoo (Bing-powered, 2009 agreement), DuckDuckGo (most traditional links)
IndexNow                  ──► Bing ⇄ Yandex (shared since 2022), Naver, Seznam; Yep (secondary). Not Google.
Own indexes               ──► Brave, OpenAI (OAI-SearchBot plus unnamed "other search providers"),
                              Anthropic (Claude-SearchBot), Perplexity (PerplexityBot), Apple (Applebot)
Owner-managed listings    ──► Google Business Profile, then Bing Places (can import from GBP); Apple Business Connect
```

Practical reading:

- Two indexes, Google's and Bing's, carry most of the surface: classic search, AI Overviews, AI Mode, Gemini, Copilot, Yahoo and DuckDuckGo.
- Verify the site in Search Console and in Bing Webmaster Tools, and keep both indexes healthy. That is the highest-value work. **Doc**

## 4. Training crawlers: the trade-off, stated accurately

The site currently allows GPTBot, Google-Extended, Applebot-Extended, ClaudeBot, CCBot and meta-externalagent, through the wildcard rule. Changing that is **the owner's decision**, and this register recommends no change.

What blocking would and would not do:

- **GPTBot, ClaudeBot, Applebot-Extended, CCBot, meta-externalagent:** future content is excluded from those operators' training sets, or from Common Crawl's dataset. Search and retrieval visibility is unaffected, because OAI-SearchBot, Claude-SearchBot, Claude-User and Applebot are separate tokens. Content already collected is not withdrawn. For CCBot, the dataset is reused by third parties that the site cannot track.
- **Google-Extended:** this is not training-only. Google's grounding documentation says pages that disallow Google-Extended are not used to ground Gemini Apps or Gemini/Vertex API answers. Blocking it would therefore also remove the site from Gemini's cited sources. Google Search, AI Overviews and AI Mode are unaffected.
- **Against blocking:** for a local service business, being described accurately by assistants has value. Models trained without the site rely on third-party descriptions of Ray.
- **For blocking:** keeping the site's text and photographs out of model training. Note that robots.txt governs crawling, not rights, and images remain fetchable by permitted crawlers.

## 5. Vercel

- **AI Bots managed ruleset:** inactive by default; the dashboard shows "Allow". Its two categories, *AI Crawlers* and *AI Assistants*, can be set to off, log or deny independently. Recommendation: keep both at Allow. **Doc**
- **Bot Protection managed ruleset:** off unless turned on, with modes log or challenge. When it is on, verified bots, including search-engine crawlers, are allowed through. Vercel maintains its verified-bot list. **Doc**
  - Whether a given AI crawler counts as "verified" for Vercel is not listed in the documentation that was read *(unconfirmed)*.
  - After any firewall change, confirm fetches with Search Console URL Inspection and in Bing Webmaster Tools. **BP**
- **Preview noindex:** Vercel sends `X-Robots-Tag: noindex` by default on deployments from non-production branches. It also adds the header to the previous production deployment when a new one is promoted. It is **not** sent when a custom domain is assigned to a non-production branch; Vercel's docs show how to add it yourself (`VERCEL_ENV === "preview"` in `next.config`, or a host-scoped header in `vercel.json`). **Doc**
- **This app on previews:** the app itself adds no noindex on Vercel previews (`site.prelaunch` is true only in the local review build). Previews therefore depend on Vercel's platform header, plus canonical URLs that point at the production origin. Do not attach a custom domain to a preview branch without adding the header. **Doc**

## 6. Per-platform notes

**Google Search.**
- Supported robots.txt fields: `user-agent`, `allow`, `disallow`, `sitemap`. Others, such as `crawl-delay` and `host`, are ignored.
- Sitemaps: `priority` and `changefreq` are ignored. `lastmod` is used only when "consistently and verifiably accurate", so use a real per-page date. **Doc**
- The sitemap ping endpoint is retired. Submit through Search Console or the robots.txt `Sitemap:` line. **Doc**
- The Indexing API is limited to JobPosting and BroadcastEvent pages, so it does not apply here. **Obs**
- Google does not use IndexNow. It said in 2021 it would test it and has announced no adoption. **Obs** for Google.

**AI Overviews and AI Mode.**
- To be eligible, a page must be indexed and eligible for a snippet. Google states no additional technical requirement.
- Controls: `nosnippet` (no use as a direct input), `data-nosnippet` (excludes marked passages), `max-snippet` (limits the amount used) and `noindex`. Google-Extended has no effect on these features.
- Traffic is counted inside Search Console's Web search totals.
- Google is testing a further control with some UK site owners. **Exp**

**Gemini.** Grounds answers on Google Search, and is gated by Google-Extended (see §4).

**Google Business Profile and Maps.**
- A business with no storefront that serves customers at their location must hide its address.
- Up to 20 service areas, within roughly two hours' drive of the base.
- Only Ray or Eric can create or claim the profile. **Doc**

**Bing.**
- Verify the site in Bing Webmaster Tools (the verification file is already deployed) and submit the sitemap. **Doc**
- Bing (2025): `changefreq` and `priority` are ignored. Bing asks for accurate `lastmod` and warns against stamping the generation time. **Doc**
- The AI Performance report has been in public preview since February 2026, with intents, topics and citation share added in June 2026. It shows citations in Copilot and Bing AI answers, but no clicks.
- New AI preferences, announced 30 Oct 2026:
  - AI Training can be set in robots.txt or per page.
  - AI Grounding is set per page only, with values Allow (default), DisallowExtended or Disallow. No site-wide robots.txt grounding setting exists.
  - Effective from 1 Feb 2027. From 1 Mar 2027, NoArchive and NoCache stop being read as AI signals.
  - This site uses neither tag, so no action is required. **Doc** (official help page; dates corroborated by trade press)

**Bing Places.** Relaunched in October 2025. It can import from Google Business Profile and keep the listing in sync. Service-area address hiding is described only in third-party guides *(unconfirmed)*.

**Microsoft Copilot.** Sends generated queries to Bing search and grounds its answers on the results. It has no crawler of its own.

**Yahoo.** Bing-powered under the 2009 Microsoft–Yahoo agreement. Present-day terms were not re-verified from a Yahoo page. There is no separate work to do.

**DuckDuckGo.**
- Traditional links come "largely" from Bing.
- DuckDuckBot obeys robots.txt and has a published IP list.
- DuckAssistBot fetches for AI answers, which cite their sources, and is not used for training.

**Brave Search.**
- Independent index (Brave claims more than 30 billion pages *(secondary)*), licensed through an API to third parties, including AI products *(secondary)*.
- The crawler does not advertise its own user-agent. It crawls only what Googlebot may crawl. "Bravebot" entries in bot directories are unverified.

**OpenAI.**
- OAI-SearchBot governs ChatGPT search. Opted-out sites can still appear as navigational links, and robots.txt changes take effect in about 24 hours.
- ChatGPT search also queries unnamed "other search providers".
- ChatGPT-User is user-initiated, and robots.txt "may not apply" to it.
- GPTBot is the training crawler and is independent of search.
- The documentation has moved to developers.openai.com.

**Anthropic.**
- ClaudeBot is the training crawler. Claude-SearchBot indexes for Claude search. Claude-User fetches on a user's request.
- All three honour robots.txt, including `Crawl-delay`.
- No IP ranges are published.

**Perplexity.**
- PerplexityBot indexes, and Perplexity says it builds no foundation models.
- Perplexity-User generally ignores robots.txt.
- IP JSON files are published.
- In 2025, Cloudflare reported undeclared crawling by Perplexity that evades robots.txt.

**Apple.**
- Applebot powers Siri, Spotlight and Safari features.
- Applebot-Extended is a control token for training only, and blocking it does not stop Applebot.
- Apple Business Connect lets a business claim its place card in Maps, Siri, Wallet and Messages. **BP** for Ray.

**Common Crawl.** CCBot obeys robots.txt and Crawl-delay. It has dedicated IP ranges with reverse DNS, published as `ccbot.json`.

**Meta.**
- meta-externalagent is used for AI training and indexing, and honours robots.txt. Changes can take up to 24 hours.
- meta-externalfetcher (user-initiated) and facebookexternalhit (link previews) may bypass robots.txt.
- Keep facebookexternalhit allowed so shared links show previews.

**IndexNow.**
- Key file: a UTF-8 file `<key>.txt` at the site root containing the key. A `keyLocation` elsewhere limits the key to that path.
- Endpoint: `https://api.indexnow.org/indexnow`, or an engine's own endpoint.
- Limit: up to 10,000 URLs per POST. Oversized or invalid requests return 422.
- Submissions are shared among participating engines.
- Optional: notifying on deploy helps Bing, Copilot, Yahoo and DuckDuckGo freshness. It has no effect on Google. **Doc** (protocol) / **Exp** (benefit size)

## 7. Myths to reject

| Claim | Verdict | Evidence |
|---|---|---|
| `llms.txt` is a ranking or AI-inclusion signal | **Obs** | Google's AI-features guide lists it as not needed for AI Overviews or AI Mode. Google's John Mueller (2025): no AI system currently uses it. No vendor in this register documents reading it. Serving one is harmless. |
| FAQPage markup earns FAQ rich results | **Obs** | Limited to authoritative government and health sites from August 2023. Reported deprecated for all sites from 7 May 2026 *(secondary reports of Google's doc notice)*. The markup may stay. |
| HowTo markup earns rich results | **Obs** | Removed from mobile in August 2023 and from desktop in September 2023. |
| robots.txt `Host:` sets the preferred domain | **Obs** | Not a Google-supported field. Canonicals and the apex→www redirect do this job. |
| Sitemap `priority` / `changefreq` steer crawling | **Obs** | Ignored by Google and by Bing. |
| Any `lastmod` works / "now" forces a recrawl | **Obs** | Google uses it only if consistently accurate. Bing warns against generation-time stamps. |
| Blocking Google-Extended removes the site from AI Overviews | **Obs** | It does not affect Search, AI Overviews or AI Mode. It does affect Gemini training and Gemini grounding. |
| Blocking GPTBot removes the site from ChatGPT search | **Obs** | ChatGPT search inclusion is governed by OAI-SearchBot. |
| IndexNow or the Indexing API speeds up Google | **Obs** | Google does not use IndexNow. The Indexing API covers JobPosting and BroadcastEvent only. |
| Ping Google with the sitemap URL | **Obs** | The endpoint was retired in 2023. |
| `crawl-delay` throttles Googlebot | **Obs** | Not supported by Google. Anthropic and Common Crawl do honour it. |
| AI search needs special schema, "chunking" or AI rewrites | **Obs** | Google: no additional technical requirements. |
| A user-initiated fetcher always obeys robots.txt | **Obs** | ChatGPT-User ("may not apply"), Perplexity-User and meta-externalfetcher may not. |

## Sources (official unless marked)

Google:
- https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
- https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests
- https://developers.google.com/crawling/docs/google-extended
- https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt
- https://developers.google.com/search/blog/2019/07/a-note-on-unsupported-rules-in-robotstxt
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- https://blog.google/products-and-platforms/products/search/new-controls-website-owners/
- https://developers.google.com/search/apis/indexing-api/v3/using-api
- https://developers.google.com/search/blog/2023/08/howto-faq-changes
- https://developers.google.com/search/docs/appearance/structured-data/faqpage
- https://firebase.google.com/docs/ai-logic/grounding-google-search
- https://ai.google.dev/gemini-api/docs/google-search
- https://support.google.com/business/answer/3038177
- https://support.google.com/business/answer/9157481
- https://support.google.com/business/answer/10514137

Microsoft and Yahoo:
- https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0
- https://www.bing.com/toolbox/verify-bingbot
- https://www.bing.com/toolbox/bingbot.json
- https://www.bing.com/webmasters/help/new-ai-preferences-2t1cc16d
- https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare
- https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search
- https://blogs.bing.com/webmaster/february-2023/The-Importance-of-Setting-the-lastmod-Tag-in-Your-Sitemap
- https://blogs.bing.com/webmaster/january-2022/IndexNow-Announcing-Sharing-of-Submitted-URLs
- https://blogs.bing.com/search/October-2025/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research
- https://help.ads.microsoft.com/apex/index/3/en/56855
- https://learn.microsoft.com/copilot/microsoft-365/manage-public-web-access
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-ai-public-websites
- https://news.microsoft.com/2009/07/29/microsoft-yahoo-change-search-landscape/

IndexNow:
- https://www.indexnow.org/documentation
- https://www.indexnow.org/faq
- https://www.bing.com/indexnow/getstarted

Other search and AI operators:
- DuckDuckGo: https://duckduckgo.com/duckduckgo-help-pages/results/duckduckbot
- DuckDuckGo: https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot
- DuckDuckGo: https://duckduckgo.com/duckduckgo-help-pages/results/sources
- Brave: https://search.brave.com/help/brave-search-crawler
- OpenAI: https://developers.openai.com/api/docs/bots
- OpenAI: https://help.openai.com/en/articles/9237897-chatgpt-search
- Anthropic: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Perplexity: https://docs.perplexity.ai/guides/bots
- Apple: https://support.apple.com/en-us/119829
- Apple: https://www.apple.com/newsroom/2023/01/introducing-apple-business-connect/
- Common Crawl: https://commoncrawl.org/ccbot
- Common Crawl: https://commoncrawl.org/faq
- Meta: https://developers.facebook.com/docs/sharing/webmasters/web-crawlers

Vercel:
- https://vercel.com/kb/guide/are-vercel-preview-deployment-indexed-by-search-engines
- https://vercel.com/docs/headers/response-headers
- https://vercel.com/docs/vercel-firewall/vercel-waf/managed-rulesets
- https://vercel.com/docs/bot-management
- https://vercel.com/kb/guide/how-to-utilize-vercels-bot-management-features
- https://vercel.com/docs/cli/firewall

Secondary (trade press, used only where marked):
- Search Engine Journal on the 2026 deprecation of FAQ rich results: https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/
- Search Engine Roundtable on llms.txt: https://www.seroundtable.com/google-llms-txt-39607.html
- Cloudflare on Perplexity's crawling: https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/
- Search Engine Land on Google's 2021 IndexNow test: https://searchengineland.com/google-is-testing-the-indexnow-protocol-for-sustainability-375932
