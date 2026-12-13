# Milah by Kolkata Shop — Boutique Demo

A responsive frontend demonstration for **Milah by Kolkata Shop**, designed to help customers discover dupattas, submit outfit matching enquiries, and request custom dyeing via WhatsApp.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Lucide React** icons

## Setup & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables (optional for demo mode):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set `VITE_WHATSAPP_NUMBER` to a verified WhatsApp Business number in international format without `+` or spaces (for example, `919876543210`).

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Environment Variables

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number in international format (digits only). If unset, the app displays a setup placeholder and disables direct WhatsApp launch. | `""` (empty) |
| `VITE_BRAND_NAME` | Display name used in headings, footer, and prefilled WhatsApp messages. | `Milah by Kolkata Shop` |

## Demo Limitations

- **Sample Catalogue:** All dupatta items in `src/data/dupattas.ts` are placeholder examples with generated textile-inspired visuals. They do not represent live inventory, pricing, or fabric specifications.
- **No Backend or Storage:** Form submissions do not upload files or store customer data on a server. Uploaded outfit photos remain in the browser for preview only; customers are reminded to attach the photo manually in WhatsApp.
- **No Automated Matching:** The "Match My Outfit" and "Custom Dye Request" flows prepare a structured WhatsApp message for personal review by the boutique team.

## Deployment

This is a static Vite application. After running `npm run build`, deploy the `dist/` directory to any static host (such as Vercel, Netlify, or Cloudflare Pages) and configure `VITE_WHATSAPP_NUMBER` in your host's environment settings.
