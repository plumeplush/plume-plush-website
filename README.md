# Plume & Plush website

Plain HTML, CSS and JavaScript. No build step.

- `website/index.html`: all the text, sections, contact details and the enquiry form
- `website/style.css`: colours, type and layout
- `website/script.js`: menu, project filters, photo galleries (text and photos per project) and the form
- `website/assets/`: photos, logos and fonts
- `lib/enquiry.js`: emails enquiries to anna@plumeplush.com (used by `api/` on Vercel and `functions/` on Cloudflare)

Old page addresses (/about, /services, /contact, /book) are redirected in both `vercel.json` and `website/_redirects`. Keep the two in step.

## Hosting

The enquiry form needs a `RESEND_API_KEY` secret on the host. Never put the key in this repository.

- Vercel: settings are in `vercel.json`
- Cloudflare Pages: no framework preset, build command blank, output directory `website`

## Preview on a computer

`cd website && python3 -m http.server 8000`, then open http://localhost:8000 (the form does not send from there).

## Before launch

Remove "Private website concept · Not the live website" from the footer in `website/index.html`.
