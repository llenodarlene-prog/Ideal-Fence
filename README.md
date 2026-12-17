# Ideal Fence website experience mockup

This repository contains the review version of the Ideal Fence website. The deployable static site is in `dist/`; serve that directory as the web root. The pages are assembled by the scripts in `dist/` and require no build step.

## Preview locally

```bash
python -m http.server 4173 --directory dist
```

Open `http://localhost:4173/`.

## Search and launch notes

Each of the 29 routes has a unique title, meta description, canonical URL, social preview tags, a page-level schema graph, and a single page H1. The final SEO script runs after the page content scripts so its Service, BreadcrumbList, and FAQPage nodes describe the rendered page. The mockup deliberately has `noindex, nofollow`, and its canonical and social URLs point to the review domain. Before a production launch, confirm final URLs, update the canonical and structured-data page URLs to the live domain, replace social images as needed, remove the preview banner and noindex directive, and verify the quote form submits successfully.

The mockup should remain a review artifact until the client approves copy, images, service claims, and the quote workflow.

## Developer handoff and AI readiness

Read [DEVELOPER_HANDOFF.md](DEVELOPER_HANDOFF.md) for the brand voice, approved scope, page structure, SEO/AEO/GEO requirements, structured data, local search, and launch QA. The review build includes a `robots.txt` Content-Signal directive, a verified Google Maps `sameAs`, a Markdown homepage alternate, `llms.txt`, and `_headers` for hosts that support static header rules.

This is still a static site. It does not perform `Accept: text/markdown` negotiation and does not have an MCP server. Do not add a Server Card until a functioning MCP endpoint exists. Test whether the deployment honors `_headers`; otherwise set the homepage `Link` header in the production CDN or server.
