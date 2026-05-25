# Handyman Demo Site — Netlify/GitHub Desktop Ready

This ZIP has been repackaged so the real Next.js app is at the root of the folder.

## Use this folder as the GitHub repo root

When you unzip this package, open/commit the folder that contains:

- package.json
- netlify.toml
- app/
- components/
- public/

## Netlify settings

Because `netlify.toml` is included, Netlify should read these automatically:

- Build command: npm run build
- Publish directory: .next

If Netlify asks you to enter settings manually, use:

- Base directory: leave blank
- Build command: npm run build
- Publish directory: .next

Do not use `homepage` as the publish directory. That folder was only a screenshot/design preview folder in the original export.

## Client customization checklist

Before presenting this as a final client site, update:

- Business name/logo
- Phone number, especially the current placeholder tel:+15555550123
- Contact form destination or CRM integration
- Footer social/legal links
- Service area/city text
- Real reviews/photos if available
