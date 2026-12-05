# Agent guide: tracheainc.com

## Hosting status (5 December 2026)

- **Live `tracheainc.com` still runs on Hostinger Horizons.** Publishing this folder does not change it yet.
- **Test site:** `social-royalblue-llama-84.hostingersite.com` (ordinary web hosting, Node.js). Search engines are told not to index it.
- The domain moves only after the owner approves the test site. When it has moved, update this section.

## Where to change things

| What | Where |
|---|---|
| Name, email, hero and share images | `src/constants/site.ts`, `public/images/` |
| Services, AI solutions, process text | `src/data/services.ts` |
| Page sections | `src/components/home/` |
| Header, footer | `src/components/site-header.tsx`, `site-footer.tsx` |
| Styles | `src/index.css` |
| Title and description | `src/routes/home.tsx` |
| Sitemap, robots | `src/routes/sitemap.xml.ts`, `robots.txt.ts` |
| Production server | `server.js` |

`hello@tracheainc.com` is also written directly in `services.tsx` and `ai-solutions.tsx`.

## Publishing

A git push does **not** publish. `npm run build` must pass, then remove `build/` and `.react-router/` and deploy this folder with the Hostinger MCP tool `hosting_deploy`: type `nodejs`, appType `express`, nodeVersion 22, packageManager `npm`, buildScript `build`, entryFile `server.js`, rootDirectory `.`, and a short `message`. Poll `hosting_get-deployment` until completed, then check the live pages.

Domain: the test site above until the move is done, `tracheainc.com` afterwards. Confirm the domain with the owner before deploying to a site that has content.

Check after publishing: `/`, `/robots.txt`, `/sitemap.xml`, `/api/health`; desktop and 375px wide.

## Cautions

- Email for the domain uses Hostinger MX records. Do not change DNS mail records.
- Give a replaced image a new file name; static files are cached.
- The Horizons visual editor and its tooling were removed from this repository. The original export is the first commit.
