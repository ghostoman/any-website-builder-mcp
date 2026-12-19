# Small online store, translation, publish

**Prompt**

> Create an online store page for "Kiln & Co", handmade ceramic mugs from Porto.
> Six products with prices in EUR (€24–€38), a shipping section (EU 3–5 days, free over €80), returns policy, FAQ and a contact form.

**Expected tool calls**

1. `create_website`
2. `preview_website` (desktop and mobile)

**Follow-ups**

> Translate the whole site to Portuguese.

`edit_website`

> Publish it.

`publish_website` with `action: "publish"`.
On a free website the tool returns `paymentRequired: true` and an `unlockUrl`; the assistant gives you the link.
After you unlock the website ($29.99 once, or any plan), ask again and it goes live on `https://<name>.anywebsitebuilder.app`.
