# Agency workflow

For freelancers and studios who prepare drafts for several clients.

**Prompt**

> Check how many websites and edits I have left this month.

`account_usage`

> Create three first drafts for a pitch tomorrow:
> 1) "Northline Physio", physiotherapy clinic in Manchester, booking form, insurance FAQ.
> 2) "Saltwater", seafood restaurant in Brighton, menu with prices, private dining.
> 3) "Brightdesk", coworking space in Leeds, day pass £18, monthly £220, tour booking.
> Share a review link for each.

`create_website` ×3 → `share_website` ×3

**After the client picks one**

> Export Northline Physio for Netlify.

`export_website` with `format: "netlify"`. Returns a private ZIP link (paid website or plan).

Other formats: `static`, `vercel`, `cloudflare`, `github`, `docker`.
