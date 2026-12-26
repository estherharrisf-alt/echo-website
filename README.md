# Echo Group of Companies website

Public website for Echo Group of Companies, a construction and engineering company in Monrovia, Liberia. Built with Next.js, to be hosted on Vercel.

## Change the content

| To change | Edit |
|---|---|
| Phone, WhatsApp, email, address, Facebook, optional staff login link | `src/company.ts` |
| Services, questions, menu, photographs, finished projects | `src/content.ts` |
| Building sizes, prices and locations in the cost calculator | `src/lib/cost.ts` |
| Logo | `src/components/logo.tsx` |
| Page wording | `src/app/<page>/page.tsx` |

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run build
npm run typecheck
npm run lint
npm test               # calculators, form checks, email
npm run test:e2e       # browser tests; run the build first
npm run check:launch   # lists what still blocks a public launch
```

## Before launch

`npm run check:launch` must pass. Today it asks for:

1. Echo's phone or WhatsApp number, and email address.
2. An inbox for enquiries. Create a Resend account, verify Echo's domain, then set `FORM_DELIVERY=resend`, `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM` in Vercel.
3. Echo's approval of the building prices. The current ones are sample figures from the earlier site.
4. The official logo file. The current one is redrawn from the earlier site.
5. The public web address in `NEXT_PUBLIC_SITE_URL`.

Then set `SITE_MODE=live` and redeploy. Until then the site is hidden from search engines, and the quote form tells visitors that nothing was sent.

## Photographs and typeface

The photographs are stock images from Echo's earlier site and do not show Echo projects; the footer says so. Confirm their licences before launch, and replace them with Echo's own photographs when they are available. The typeface is Archivo (SIL Open Font License).
