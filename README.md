<p align="center">
  <a href="https://anywebsitebuilder.app?utm_source=github&utm_medium=mcp-readme"><img src="assets/icon.png" width="88" alt="Any Website Builder logo"></a>
</p>

<h1 align="center">Any Website Builder MCP server</h1>

<p align="center">
  <b>Let Claude, Cursor, VS Code, Windsurf or any MCP client build a real, responsive website from a plain-language brief, then edit, preview, share, publish and export it.</b>
</p>

<p align="center">
  <a href="https://anywebsitebuilder.app?utm_source=github&utm_medium=mcp-readme">Website</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#tools">Tools</a> ·
  <a href="#free-and-paid">Free and paid</a> ·
  <a href="#example-prompts">Example prompts</a> ·
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <img alt="Remote MCP" src="https://img.shields.io/badge/MCP-remote%20Streamable%20HTTP-111">
  <img alt="Free key" src="https://img.shields.io/badge/key-free-2ea44f">
  <img alt="Tools" src="https://img.shields.io/badge/tools-10-0969da">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-lightgrey">
</p>

```
Endpoint:  https://anywebsitebuilder.app/mcp
Transport: Streamable HTTP (JSON-RPC), stateless
Auth:      Authorization: Bearer awb_mcp_…   (free key, Google sign-in)
```

![Six different wedding photographer websites generated from one brief](assets/one-brief-six-designs.jpg)
<sub>One brief ("wedding photographer portfolio"), six generated designs. Each one is a full multi-section site with its own layout, typography and photos.</sub>

## What it does

[Any Website Builder](https://anywebsitebuilder.app?utm_source=github&utm_medium=mcp-readme) is an AI website builder made by [Serhii Dovhyi](https://github.com/ghostoman). This MCP server gives your AI assistant the same engine:

- **Brief to website.** "Coffee shop in Lisbon with a menu, opening hours and a booking form" becomes a complete site: hero, sections, pricing, FAQ, contact form, footer. Two words are enough; a detailed brief with real prices and contacts works best.
- **Plain-language edits.** "Make the hero darker, add a FAQ about delivery, put Pricing before Reviews, add a phone field to the form." Several changes can go in one instruction.
- **Previews.** Desktop and mobile JPEG previews come back into the chat, so the assistant can check its own work before showing you.
- **Share, publish, export.** A view-only share link on any account; publishing on `<name>.anywebsitebuilder.app` and a code ZIP (HTML, CSS, JS, images) for your own hosting on paid websites.
- **Many kinds of sites.** Landing pages, portfolios, online stores, restaurants and cafes, salons, agencies, real estate, SaaS products, events, personal pages.
- **20 languages.** English, Spanish, Portuguese, French, German, Italian, Polish, Dutch, Turkish, Ukrainian, Russian, Arabic, Hindi, Indonesian, Vietnamese, Japanese, Korean, Chinese, Thai and Bengali; pass `language` to `create_website` or just ask in your language.
- **Export targets.** Plain HTML/CSS/JS, Vercel, Cloudflare Pages, Netlify, GitHub Pages, Docker + Nginx.

## Quick start

### 1. Get a free key

1. Open [anywebsitebuilder.app](https://anywebsitebuilder.app?utm_source=github&utm_medium=mcp-readme) and sign in with Google.
2. Open **Account → Plan → MCP** and click **Create key**.
3. Copy the key (`awb_mcp_…`). It appears only once, works for 90 days and can be revoked or replaced there.

No key yet? You can still connect: tool discovery and `get_pricing` work without one, and other tools reply with these steps.

### 2. Connect your client

<details open>
<summary><b>Claude Code</b></summary>

```bash
claude mcp add --transport http any-website-builder https://anywebsitebuilder.app/mcp \
  --header "Authorization: Bearer awb_mcp_YOUR_KEY"
```
</details>

<details>
<summary><b>Claude Desktop</b> (stdio bridge, Node 18+)</summary>

`claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "any-website-builder": {
      "command": "npx",
      "args": ["-y", "github:ghostoman/any-website-builder-mcp"],
      "env": { "AWB_MCP_TOKEN": "awb_mcp_YOUR_KEY" }
    }
  }
}
```

The bridge in [`bin/any-website-builder-mcp.mjs`](bin/any-website-builder-mcp.mjs) is one dependency-free file. It only talks to `https://anywebsitebuilder.app/mcp` and refuses redirects, so your key cannot be sent anywhere else.
</details>

<details>
<summary><b>Cursor</b></summary>

`~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "any-website-builder": {
      "url": "https://anywebsitebuilder.app/mcp",
      "headers": { "Authorization": "Bearer awb_mcp_YOUR_KEY" }
    }
  }
}
```
</details>

<details>
<summary><b>VS Code (GitHub Copilot agent mode)</b></summary>

`.vscode/mcp.json`. VS Code asks for the key once and stores it securely:

```json
{
  "inputs": [
    { "type": "promptString", "id": "awb-key", "description": "Any Website Builder MCP key", "password": true }
  ],
  "servers": {
    "any-website-builder": {
      "type": "http",
      "url": "https://anywebsitebuilder.app/mcp",
      "headers": { "Authorization": "Bearer ${input:awb-key}" }
    }
  }
}
```
</details>

<details>
<summary><b>Windsurf</b></summary>

`~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "any-website-builder": {
      "serverUrl": "https://anywebsitebuilder.app/mcp",
      "headers": { "Authorization": "Bearer awb_mcp_YOUR_KEY" }
    }
  }
}
```
</details>

<details>
<summary><b>OpenAI Codex CLI</b></summary>

`~/.codex/config.toml`, with the key in the `AWB_MCP_TOKEN` environment variable:

```toml
[mcp_servers.any-website-builder]
url = "https://anywebsitebuilder.app/mcp"
bearer_token_env_var = "AWB_MCP_TOKEN"
```
</details>

<details>
<summary><b>Gemini CLI</b></summary>

`~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "any-website-builder": {
      "httpUrl": "https://anywebsitebuilder.app/mcp",
      "headers": { "Authorization": "Bearer awb_mcp_YOUR_KEY" }
    }
  }
}
```
</details>

<details>
<summary><b>Any other client</b></summary>

- Remote (Streamable HTTP): `https://anywebsitebuilder.app/mcp` with header `Authorization: Bearer awb_mcp_…`
- Stdio: `npx -y github:ghostoman/any-website-builder-mcp` with env `AWB_MCP_TOKEN=awb_mcp_…`
- Docker: `docker build -t awb-mcp . && docker run -i --rm -e AWB_MCP_TOKEN=awb_mcp_… awb-mcp`
</details>

### 3. Ask for a website

> Build me a one-page site for "Copper Kettle", a specialty coffee shop in Lisbon. Menu with prices, opening hours, a booking form and an Instagram link. Show me the mobile preview.

## Tools

| Tool | What it does | Key | Uses quota |
|---|---|---|---|
| `get_pricing` | What is free and what is paid, current USD prices, how to get a key | not needed | no |
| `account_usage` | Plan or free access, websites and edits left, period end | yes | no |
| `list_websites` | Your websites, most recent first | yes | no |
| `get_website` | Outline, palette, section IDs, edits left, whether it can be published or exported, the unlock link | yes | no |
| `create_website` | New website from a brief (`prompt`, optional `language`, `style`) | yes | 1 website |
| `edit_website` | Change a website in plain language, optionally limited to one section (`block`) | yes | 1 edit |
| `preview_website` | Private JPEG preview, `desktop` or `mobile` | yes | no |
| `share_website` | Turn a view-only share link on or off | yes | no |
| `publish_website` | Publish on `<name>.anywebsitebuilder.app` or take it offline | yes | paid website |
| `export_website` | Private ZIP with the site code for your hosting | yes | paid website |

Every tool carries MCP annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`), so well-behaved clients ask before changing anything. The server also sends instructions that tell the assistant to confirm before spending quota, publishing or exporting.

## Free and paid

The key is free for every account and uses the same allowance as the website. Prices below are what `get_pricing` returns today; the tool is always the source of truth.

| | Free | One-site pack | Plans |
|---|---|---|---|
| Price | $0 | **$29.99** once, no subscription | Creator $19.99/mo · Pro $49.99/mo · Agency $149.99/mo · White Label $499/mo |
| Websites | 3 | 1 (the one you unlock) | 10 · 30 · 100 · 350 new per month |
| Edits | 6 per website | 100 for that website | 40 · 120 · 400 · 1,400 per month |
| Drafts, edits, previews | ✓ | ✓ | ✓ |
| View-only share link | ✓ | ✓ | ✓ |
| Publish on `<name>.anywebsitebuilder.app` | – | ✓ | ✓ |
| Export code (ZIP) | – | ✓ | ✓ |
| "Made with" badge | on | on, can be switched off | on, can be switched off; off by default on Agency and White Label |
| MCP rate limit | 60/min | 60/min | 120/min · White Label 300/min |

Yearly billing is 12 months for the price of 10. When a free website needs publishing or export, the tool answers with a direct unlock link instead of failing silently, and the assistant passes it to you. Nothing is ever charged through MCP: payment happens on the website, by you.

Full details: [anywebsitebuilder.app/pricing](https://anywebsitebuilder.app/pricing?utm_source=github&utm_medium=mcp-readme).

## Example prompts

- "Make a portfolio for a wedding photographer in Austin. Dark, editorial, big photos. Then show me desktop and mobile."
- "Create an online store page for handmade ceramic mugs, 6 products with prices in EUR, shipping info and a FAQ."
- "Build a landing page for my SaaS invoice tool: hero, three features, pricing table with Free and Pro, testimonials, signup form."
- "On my bakery site: change the accent color to deep green, add a 'Custom cakes' section after the menu and remove the newsletter block."
- "Add a select field 'Event type' with Wedding, Birthday, Corporate to the contact form, and make it required."
- "Translate the whole site to Spanish."
- "Share a preview link I can send to my client."
- "Publish the yoga studio site." (paid website)
- "Export the site for Netlify." (paid website)

More flows in [`examples/`](examples/).

## How a session usually goes

```
get_pricing ──► account_usage ──► create_website ──► preview_website (mobile, desktop)
                                         │
                                         ▼
                        edit_website (repeat) ──► preview_website
                                         │
                     ┌───────────────────┼────────────────────┐
                     ▼                   ▼                    ▼
              share_website      publish_website        export_website
              (free)             (paid website)         (paid website)
```

## FAQ

**Is it free?** The MCP key is free. Every account gets 3 websites with 6 edits each, previews and share links at no cost. Publishing and code export need a one-site pack ($29.99 once) or a plan.

**Do I need to install anything?** No. It is a hosted remote server; paste the URL and header into your client. The stdio bridge in this repo is only for clients that cannot connect to remote servers.

**What does the AI see?** Your websites' outlines and the previews you request. `list_websites` never returns your original prompts or share tokens. See the [privacy policy](https://anywebsitebuilder.app/privacy).

**Can the assistant spend my money?** No. MCP tools can only use the allowance you already have. Purchases happen on the website, by you.

**Can I edit the result by hand?** Yes. Every website opens in the visual editor at anywebsitebuilder.app (`get_website` returns the link), and exported code is plain HTML, CSS and JavaScript.

**Which languages?** 20: en, es, pt, fr, de, it, pl, nl, tr, uk, ru, ar, hi, id, vi, ja, ko, zh, th, bn. Ask for the site in the language you need.

**Something broke?** Open an [issue](https://github.com/ghostoman/any-website-builder-mcp/issues). Include the tool name and the time, never your key.

## Security

- Keys look like `awb_mcp_<40 hex>.<43 chars>`, one per account, valid 90 days, revocable in Account → Plan → MCP.
- Send the key only to `https://anywebsitebuilder.app/mcp`. The stdio bridge hard-codes that URL and rejects redirects.
- Requests are rate limited per key and per IP.
- Report vulnerabilities privately via [anywebsitebuilder.app/contact](https://anywebsitebuilder.app/contact), not in public issues.

## About

Any Website Builder is built by **Serhii Dovhyi** ([@ghostoman](https://github.com/ghostoman)), a senior motion designer and developer from Dnipro, Ukraine.

- Website: [anywebsitebuilder.app](https://anywebsitebuilder.app?utm_source=github&utm_medium=mcp-readme)
- For AI assistants: [anywebsitebuilder.app/llms.txt](https://anywebsitebuilder.app/llms.txt)
- Terms: [anywebsitebuilder.app/terms](https://anywebsitebuilder.app/terms)

The bridge, docs and examples in this repository are MIT-licensed. The hosted service is used under its own terms.
