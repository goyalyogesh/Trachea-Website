# Agent guide: tracheainc.com

## Hosting

- `tracheainc.com` runs on Hostinger web hosting as a Node.js app (moved from Horizons on 5 December 2026; the Horizons site was deleted).
- Test site: `social-royalblue-llama-84.hostingersite.com`, same code, hidden from Google.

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

A git push does **not** publish. `npm run build` must pass, then remove `build/` and `.react-router/` and deploy this folder with the Hostinger MCP tool `hosting_deploy`: type `nodejs`, appType `express`, nodeVersion 22, packageManager `npm`, buildScript `build`, entryFile `server.js`, rootDirectory `.`, and a short `message`. Poll `hosting_get-deployment` until completed, then check the live pages.

Domain: `tracheainc.com`. Show large changes on the test site first and get the owner's approval.

Check after publishing: `/`, `/robots.txt`, `/sitemap.xml`, `/api/health`; desktop and 375px wide.

## Cautions

- Email for the domain uses Hostinger MX records. Do not change DNS mail records.
- The DNS zone also serves the `llm-api` and `gymverse-api` subdomains on another server. Never reset DNS.
- Give a replaced image a new file name; static files are cached.
- The Horizons visual editor and its tooling were removed from this repository. The original export is the first commit.
