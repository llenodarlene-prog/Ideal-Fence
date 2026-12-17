# Ideal Fence: developer and search handoff

Updated December 17, 2026. This repository is the **review mockup**, not the production website. The deployable web root is `dist/`. Start with `README.md`, then this brief. Preserve James and Monica's approved homeowner message while implementing the technical layers.

## 1. Brand and offer

- **Business:** Ideal Fence LLC, 500 Reynolds Drive, Kokomo, IN 46902; (765) 434-6170; sales@idealfencellc.com. Verify these against the current Google Business Profile before production release.
- **People:** James and Monica, the guides behind the Kokomo business. The site references experience since 2001. Do not turn that into an unverified founding date or warranty promise.
- **Value proposition:** The homeowner wants a yard that suits daily life. Choosing materials, fence lines, gates, and a quote can feel uncertain. Ideal Fence helps clarify the need, compare a useful plan, and install the fence. The transformation is from unsure where to start to confident in the choice made.
- **Voice:** Human, calm, clear, practical, and specific. Address the homeowner directly. Explain construction and cost factors in plain language. Show what the team helps with; do not assign all the planning work to the customer. Avoid filler, pressure, generic city swaps, and unsupported superlatives.
- **Messaging structure:** External problem (the yard's actual privacy, pet, pool, access, view, or condition need) determines fence requirements. Acknowledge the internal uncertainty empathetically, then connect the solution to a better everyday experience. Use pain, agitation, solution when useful, without making every section formulaic.
- **Primary CTA:** `Request a Free Fence Quote` in Title Case on buttons. A ready buyer should find it in the header and hero. Supporting action is `Compare Fence Options`; cards link to their corresponding page. Do not multiply competing quote labels.
- **Accuracy boundaries:** No DIY or prestaining offer, no gate automation, and no Lafayette service-area claim. Route ornamental steel inquiries toward aluminum only if that remains the team's confirmed practice. Verify the scope of repair, cleaning, staining, maintenance, warranty, steel-post construction, permits, and quote response before promising them in production.

## 2. Information architecture and page intent

The repository has 29 static HTML routes. The five primary service pages are fence installation, fence replacement and removal, gate installation and replacement, fence repair, and fence cleaning, staining and maintenance. The five fence-option pages are privacy, vinyl, wood, aluminum, and chain-link. Supporting routes are Compare, Our Work, Why Ideal, Contact, the service-area hub, and 11 city pages: Kokomo, Tipton, Greentown, Sharpsville, Russiaville, Galveston, Walton, Marion, Frankfort, Noblesville, and Westfield. Check actual service coverage with the team before publishing.

Give each page one clear job: who it helps, the problem, what is included, how the work proceeds, fit and trade-offs, proof where verified, and one clear next step. Service pages should explain the service, not only materials. Material pages should explain styles, everyday use, care, gates, and construction with their interactive illustration. City pages need useful place-specific context, relevant local questions and links to services; do not copy a page and replace the town name. Do not fabricate local projects, reviews, landmarks, response times, or separate offices. The current plan defers city-by-service and suburb pages until the core pages and service footprint are approved.

Homepage order: outcome and quote, yard needs and uncertainty, James and Monica with welcome video, three-step plan, material options, project evidence and linked reviews, decision-blocking FAQs, final quote invitation. Maintain sentence-case headings with terminal punctuation where the approved design uses them. Only the hero has an H1. H2 sections and H3 subsections must reflect their content, not decorative slogans. Keep content in the DOM when interactive cards or FAQ answers are collapsed; hover-only interaction needs keyboard/touch access.

## 3. Current implementation map

- `dist/*/index.html`: route-specific title, description, preview canonical, Open Graph/Twitter fields, noindex, static initial JSON-LD, and common scripts. `dist/index.html` is the homepage.
- `dist/app.js` and later page scripts: page rendering and enhancements. The final scripts `flip-copy-final.js` and `seo-final.js` run after content scripts. Review the actual script order before editing because later scripts can replace earlier markup.
- `dist/seo-final.js`: writes canonical/social metadata and the final JSON-LD graph after rendering. It links the business, website, page, breadcrumb, service when applicable, and visible FAQ answers. The static JSON-LD in HTML is a fallback before JS runs; keep both consistent.
- `dist/styles.css`: visual system. Maintain consistent FAQ sizing, 3-plus-2 five-card layouts where applicable, section contrast, CTA contrast, mobile spacing, and accessible focus states.
- `dist/robots.txt`, `dist/llms.txt`, `dist/index.md`, `dist/_headers`: review-site crawl signals, discoverable summary/alternate, and static hosting header configuration. Test HTTP responses after each deployment.
- `.openai/hosting.json`: static deployment configuration. There is currently no application server or MCP transport.

## 4. SEO, AEO, GEO, and local search requirements

**SEO:** For every indexable production URL, write a distinct accurate title and meta description, one visible H1, descriptive section headings, self-referencing production canonical, relevant image alt text, logical internal links and anchor text, and a crawlable HTML body. The mockup is JS-rendered and explicitly `noindex, nofollow`; production should render important content in initial HTML or verify Google's rendered indexing before launch. Avoid false redirects and orphaned pages. Preserve existing live URLs where possible; map changed URLs with permanent redirects. Create and submit an XML sitemap of approved canonical URLs, verify robots directives, test mobile layout/performance, and check GSC coverage and GA4 completed quote events. Metadata and schema must use the final live URL, not this preview host.

**AEO:** Put a direct, useful answer close to a specific question heading. FAQs should answer actual buyer objections in natural language, not repeat a keyword phrase. Keep answers visible on expansion and in the DOM, with descriptive accessible controls. FAQPage markup should reflect only the exact on-page questions and answers; its presence does not guarantee a search rich result. Service and business markup should describe only real services and verified identity.

**GEO / AI discoverability:** Explain who Ideal Fence is, where it operates, what it does, why a material or scope fits, and which details vary by property. Connect claims to verifiable on-page proof and source links, especially project images, customer reviews, and local regulatory references. Keep the brand entity consistent across site, Google Business Profile, citations, and structured data. `sameAs` presently includes the known Google Maps CID URL only. Add a social or directory URL only after confirming that it is the official business profile. Machine-readable Markdown can help agents, but it must stay synchronized with the approved HTML and must never claim services that are not actually offered.

**Local SEO:** One Kokomo business identity and accurate NAP across pages and GBP. City pages represent service areas, not additional offices or GBP locations. Link the service-area hub to every approved city and each city to relevant services/options. Publish a location page only when it adds real local context and fits the actual service footprint. Use Google Business Profile posts and genuine project photos/reviews after factual and permission checks. Confirm permit and HOA advice with current local authorities; avoid blanket legal claims.

## 5. Structured data specification

The final page graph uses schema.org `HomeAndConstructionBusiness` with `@id` `https://idealfencellc.com/#business`, business URL, telephone, email, postal address and verified Google Maps `sameAs`. It also uses `WebSite`, `WebPage` (or AboutPage, ContactPage, CollectionPage), BreadcrumbList when breadcrumbs are shown, `Service` for service/material/city routes, and `FAQPage` when matching FAQ markup is present. The `provider` and `about` links refer to the same business `@id`. Preserve stable IDs and use absolute production URLs after migration. Do not create a second Kokomo office or city-specific LocalBusiness node. Validate the rendered graph on every page for parse errors, page URLs, question/answer parity, and factual accuracy. Schema does not substitute for accessible, visible content.

## 6. AI readiness and hosting handoff

| Requirement | Current review-build state | Production action and validation |
| --- | --- | --- |
| Content-Signal | Declared in `robots.txt`: search=yes, ai-input=yes, ai-train=no. Preview still has noindex. | Confirm business preference, host does not override the file, and production robots agrees with indexing policy. |
| Complete business entity | Telephone, address, email, and verified Google Maps `sameAs` in static and rendered JSON-LD. | Compare NAP and profile URL with GBP; add only verified official profiles. |
| Markdown resource | `/index.md` and `/llms.txt` are explicit static resources; homepage advertises an HTML alternate. | Keep content synchronized. Test direct `200` and `text/markdown` response for `/index.md`. |
| Homepage Link header | `dist/_headers` declares `Link`, but the review host currently **does not emit it**. The HTML `<link rel="alternate">` does appear. | Configure the production proxy/CDN or server to emit an RFC 8288 `Link` header and verify it with `curl -I /`. Do not count the static rule alone as passing. |
| Accept: text/markdown | **Not supported by this static build.** `/` remains HTML regardless of Accept. | Implement server/edge content negotiation: return the current Markdown representation with `Content-Type: text/markdown; charset=utf-8` for a Markdown Accept request, HTML otherwise, `Vary: Accept`, and the same canonical identity. Test both variants. |
| MCP Server Card | **Not published:** this repository has no real MCP endpoint or tool capabilities. | If the team elects to offer MCP, implement and secure a stateless HTTP MCP endpoint first, test discovery/list/call and authentication, then publish a card at the adopted well-known path that accurately names that endpoint and supported capabilities. Verify HTTP 200 and card schema. A card advertising a nonexistent endpoint is harmful. SEP-1649 has evolved into the experimental SEP-2127 extension; verify the current path and schema before implementation. |

The review host is not the production domain. Never transfer the review host's `noindex` state, preview copy, or mock form behavior blindly. Never enable `index` before final copy, image rights, links, schema, redirects, forms, and analytics are approved.

### AI readiness completion plan

**Definition of done:** Mark AI readiness complete only after all six checks below pass on the intended production hostname. Keep a dated record of the request, response status, relevant headers, and schema validation result in the release QA notes. A file in GitHub or a successful local test alone does not pass a live HTTP check.

1. **Content use signal:** Serve a production `/robots.txt` with the business-approved `Content-Signal: search=yes, ai-input=yes, ai-train=no`. Confirm HTTP 200 and the directive in the response body. Keep crawl access consistent with production indexing policy; the review site's `noindex` is intentional and must not be copied to production.
2. **Business identity and entity links:** On the homepage and applicable pages, expose one consistent `HomeAndConstructionBusiness` node with the verified telephone, postal address, email, canonical business URL, and `sameAs` for confirmed official profiles. Check the raw HTML and rendered JSON-LD, then compare the facts with Google Business Profile and the visible contact page. Add social profiles only after the owner confirms the URLs. Do not add a separate business entity for each service-area city.
3. **Markdown representation:** Keep `/index.md` accurate as the homepage changes. In the production server or edge handler, inspect the `Accept` header at `/`: when `text/markdown` is an acceptable representation, return the Markdown with HTTP 200, `Content-Type: text/markdown; charset=utf-8`, and `Vary: Accept`. Serve the ordinary HTML response for browser requests. Preserve the same business facts and links in both representations. Test both requests and check that caches do not mix variants.
4. **Homepage discovery header:** Emit an actual HTTP `Link` response header on `/`, such as `</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown"`. Confirm it appears on the deployed HTML response and on the Markdown variant if both are served at `/`. The HTML alternate link remains useful but does not satisfy the HTTP-header check. This review host ignored `dist/_headers`, so a production edge/server configuration is required unless the chosen host demonstrably honors that file.
5. **Working MCP service before a card:** Decide whether Ideal Fence actually needs callable agent tools. If yes, design the smallest safe read-only capability first, such as listing approved services/areas or retrieving a current page summary. Define data sources, freshness, rate limits, logging, error handling, and any authentication. Implement a real HTTPS MCP transport endpoint, then test initialization and the advertised tool/resource operations. Do not expose quote submission, customer information, pricing, or private files through MCP without separate authorization and security review.
6. **Server Card discovery:** Only after step 5 works, publish the card at the agreed discovery URL, including the requested `/.well-known/mcp/server-card.json` if the selected client checks that path. Use the then-current MCP Server Card extension schema and accurately identify the server, version, HTTPS endpoint, protocol/transport, and supported capabilities. Test that the card returns HTTP 200 with valid JSON and that its endpoint responds as advertised. Record any compatibility alias needed because the experimental card path and schema may differ from the original SEP-1649 proposal.

**Suggested release order:** Complete and validate the production identity and robots signal; deploy the Markdown and HTTP header handler; decide and implement MCP only if a real use case is approved; publish its card last. The web developer owns the server/edge and live-response tests. The SEO/content owner checks page parity, NAP, service-area accuracy, and content-use policy with James. The release owner signs off only when the evidence for every applicable check is attached.

**Minimal live checks** (replace `HOST` with the actual production hostname; inspect response bodies as well as status):

```bash
curl -i https://HOST/robots.txt
curl -i https://HOST/index.md
curl -i -H 'Accept: text/html' https://HOST/
curl -i -H 'Accept: text/markdown' https://HOST/
curl -i https://HOST/.well-known/mcp/server-card.json
```

For `/`, compare the two `Content-Type` values, confirm `Vary: Accept` when negotiating, and inspect the `Link` header. For the MCP card, follow the declared endpoint and run real protocol operations; a 200 card by itself is insufficient. If the team decides not to run an MCP service, mark that requirement **not implemented by decision**, rather than complete.

## 7. Launch and acceptance checks

1. Approve the service footprint, claims, owner photos and project captions, reviews, CTA wording, and form response process with James and Monica.
2. Replace preview canonicals/OG URLs, business links as needed, and noindex after production pages and redirects are ready. Confirm one H1 and distinct titles/descriptions on **all** routes, including mobile rendered output.
3. QA navigation and dropdowns by mouse, touch and keyboard; check card flips, plus hotspots, FAQs, video, maps, focus states, image crop, contrast, and spacing at common breakpoints. Avoid hidden text that cannot be accessed without hover.
4. Test quote submission end to end: success state, delivery to the right inbox, spam control, privacy notice, and GA4 event only on a completed request. The review form is a preview.
5. Parse JSON-LD and compare with visible copy; validate robots, sitemap, canonical, redirects, Markdown alternate, Link header, and response content types on the deployed domain. Test MCP only if an actual server is implemented.
6. Establish baseline in GSC and GA4; monitor crawl/indexing, nonbrand local queries, GBP interactions, quote completions, and errors after launch. Search gains need ongoing work over months, not a launch-day promise.

## 8. Source references and decisions

- Current public site: https://idealfencellc.com/
- Review mockup: https://ideal-fence-experience-mockup.darleneaberin760920.chatgpt.site/
- Verified Google Maps profile link: https://maps.google.com/?cid=8844115001650385511
- Content Signals reference: https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/
- Static `_headers` behavior: https://developers.cloudflare.com/pages/configuration/headers/
- MCP Server Card extension: https://github.com/modelcontextprotocol/ext-server-card

This brief is a handoff for implementation, not approval of every mockup claim. Update it when the client confirms a process or changes the service offering.

### Review-host verification on December 17, 2026

`/index.md`, `/llms.txt`, and `/robots.txt` returned HTTP 200; `/index.md` had `Content-Type: text/markdown`. The homepage returned HTML to an `Accept: text/markdown` request and had no `Link` response header. The proposed MCP card path returned 404 because no server has been built. The rendered homepage schema contained telephone, address, email and the verified Google Maps `sameAs`. These are measured outcomes, not a claim that all six agent-readiness goals are complete.
