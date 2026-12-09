# Agent guide: tracheainc.com

## Hosting

- `tracheainc.com` runs on Hostinger web hosting as a Node.js app (moved from Horizons on 5 December 2026; the Horizons site was deleted).
- Test site: `social-royalblue-llama-84.hostingersite.com`, same code, hidden from Google.

## DNS

DNS is on **Cloudflare** since 8 December 2026 (nameservers `daisy.ns.cloudflare.com`, `merlin.ns.cloudflare.com`). The domain is registered at Hostinger. Change records in Cloudflare; edits to Hostinger's DNS zone have no effect. Do not switch the nameservers back: that takes the subdomains offline.

| Records | Points to | Proxy |
|---|---|---|
| `@`, `www` | Hostinger CDN: `tracheainc.com.cdn.hstgr.net`, `www.tracheainc.com.cdn.hstgr.net` | DNS only |
| `MX`, SPF, `hostingermail-*._domainkey`, `autodiscover`, `autoconfig`, `_dmarc` | Hostinger email | DNS only |
| App and API subdomains (`llm-api`, `gymverse-api`, `aitutor-api`, `n8n`, ...) | the VPS (address is in Cloudflare; keep it out of this public repository) | Proxied |
| `schoolreach` | Cloudflare | leave as is |

Do not change the email records, and never reset DNS.

## Where to change things

| What | Where |
|---|---|
| Name, email and share image | `src/constants/site.ts`, `public/images/` |
| Services (cards and service pages), AI solutions, process text | `src/data/services.ts` |
| FAQ | `src/data/faq.ts` |
| WhatsApp number, email, hours, service area | `src/constants/site.ts` |
| Client work | `src/components/home/work.tsx` |
| Privacy policy | `src/routes/privacy.tsx` |
| Page sections | `src/components/home/` |
| Header, footer | `src/components/site-header.tsx`, `site-footer.tsx` |
| Styles and colours | `src/index.css` |
| Business types | `src/data/industries.ts` |
| Photos (AI-generated illustrations, not clients) | `public/images/people/` |
| Title and description | `src/routes/home.tsx` |
| Sitemap, robots | `src/routes/sitemap.xml.ts`, `robots.txt.ts` |
| Production server | `server.js` |

`hello@tracheainc.com` is also written directly in `ai-solutions.tsx`. The enquiry form opens WhatsApp or email on the visitor's device; no server receives it. Do not invent prices, results, testimonials or client work.

## Publishing

A push to `main` on GitHub publishes. Hostinger is linked to `goyalyogesh/Trachea-Website` (branch `main`, set up 9 December 2026) and builds and deploys tracheainc.com on every push, using the build settings stored for the site (nodejs, appType `express`, Node 22, npm, buildScript `build`, outputDirectory `build`, entryFile `server.js`). Environment variables stay in hPanel.

So: run `npm run build` locally first, and only push to `main` what is ready to go live. Large changes still go to the test site first (deploy a local folder there with `hosting_deploy`) and need the owner's approval before they are pushed. After a push, poll the Hostinger MCP tool `hosting_get-deployment` (domain `tracheainc.com`) until the build is completed, then check the live pages. A failed build leaves the previous version live; the failure comes back with its logs.

To deploy without pushing (rare), `hosting_deploy` with a local folder still works; the next push replaces it.

Check after publishing: `/`, `/robots.txt`, `/sitemap.xml`, `/api/health`; desktop and 375px wide.

## Cautions

- Give a replaced image a new file name; static files are cached.
- The Horizons visual editor and its tooling were removed from this repository. The original export is the first commit.
