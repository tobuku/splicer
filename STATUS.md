# SpliceList Status

## Done
- Core directory site: search, contractor detail pages, location pages, blog, pricing
- 51 CO/telecom images placed across site with sensitive data redacted
- Stripe payment links for Featured tier ($29/mo, $199/yr)
- Admin dashboard with review queue, publish/reject, bulk import
- Listing submission form (Formspree) + API route with validation
- Lead capture API with zod validation and 24h rate limit
- Admin auth hardened: signed JWT (12h expiry) on all admin/import API routes
- 1st Key Technology Group (Wheat Ridge, CO) added to production DB — published, verified live
- Mass assignment fix: PATCH allowlists only `published` and `verified`
- Hardcoded password removed from client bundle, NEXT_PUBLIC_ADMIN_PASSWORD deleted
- Password check uses crypto.timingSafeEqual
- ADMIN_SECRET and NEXTAUTH_SECRET both rotated to strong random values
- README updated to document new server-side JWT auth flow

## In Progress
- Security fixes uncommitted — ready to commit and push
- 10 untracked images in public/images/ ready to add
- Deslop pass: replaced blue accent (#0b5cff/#0946cc) with warm palette (#c07830/#a8682a/#8b5a21), fixed heading font weights to 500, removed glow shadows/translate/uppercase-tracking slop, set transition durations to 150ms across all 13 page files

## Blocked
- Reports API writes to filesystem (broken on Vercel read-only FS) — needs DB or /tmp
- SchemaScript.tsx missing `<` escaping in dangerouslySetInnerHTML (stored XSS risk)
- No test framework or tests exist

## Next
- Commit and push security fixes, set env vars in Vercel
- Fix SchemaScript.tsx XSS escape
- Switch submission form to post to /api/listings/submit instead of only Formspree
- Add zod to /api/listings/submit (currently hand-rolled validation)
- Cap `?limit=` param in public listings API
- Move reports API to DB storage or /tmp
