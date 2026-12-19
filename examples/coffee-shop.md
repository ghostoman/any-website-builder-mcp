# Coffee shop site from scratch

**Prompt**

> Build a one-page website for "Copper Kettle", a specialty coffee shop in Lisbon (Rua da Rosa 41).
> Menu: espresso €1.40, flat white €3.20, pastel de nata €1.30, banana bread €2.80.
> Open Mon–Fri 7:30–18:00, Sat–Sun 9:00–17:00. Add a table booking form and our Instagram @copperkettle.lx.
> Warm, minimal, lots of photos. Then show me the mobile preview.

**Expected tool calls**

1. `account_usage`: confirms a website slot is available.
2. `create_website` with the brief above.
3. `preview_website` with `device: "mobile"`.

**Follow-ups**

> Make the hero photo darker so the headline reads better, and move Opening hours above the menu.

`edit_website` → `preview_website`

> Send me a link I can show my business partner.

`share_website` with `action: "enable"`. The link is view-only and free.
