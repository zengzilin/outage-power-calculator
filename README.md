# Outage Power Calculator

A pure static SEO tool site for the long-tail topic:

`portable power station for apartment power outage calculator`

It is designed for Hostinger shared hosting, static hosting, or Hostinger Node.js hosting. The public site is a user-first calculator and educational guide, with no visible commercial sections or promotional navigation.

## Why this niche

- The search intent is practical and purchase-adjacent: users want to size a portable power station before buying.
- It avoids unsafe claims by focusing on energy planning, device wattage, and buyer education.
- The site includes utility content, contact/about pages, privacy policy, and clear navigation to support search and ad review quality.

## Deploy to Hostinger static hosting

1. Replace `https://your-domain.com` in `index.html`, guide pages, `sitemap.xml`, and `robots.txt`.
2. Replace placeholder contact and domain values before publishing.
3. Upload all files in this folder to Hostinger `public_html`.
4. In Hostinger File Manager, confirm `index.html` is directly inside `public_html`.
5. Add your final `ads.txt` seller line after Google provides your publisher ID.
6. Submit `https://your-domain.com/sitemap.xml` in Google Search Console.

## Deploy to Hostinger Node.js hosting

This project follows the same Hostinger Node.js deployment shape as `tennisplayerstory`: root-level npm scripts, a build command, and a `dist` output directory.

1. Push this repository to GitHub.
2. In Hostinger, create a Node.js app connected to this repository.
3. Use these hPanel settings:

```text
Framework preset: Other
Root directory: .
Build command: npm run build
Output directory: dist
Entry file: server.js
Package manager: npm
Node version: 20.x
```

4. Set the startup command to `npm start` if Hostinger asks for one.
5. Keep `PORT` managed by Hostinger. The server reads `process.env.PORT` automatically.

## Future integration note

The public frontend stays focused on the calculator and educational guides. If curated external resources are added later, wire them through a backend/admin flow and keep the public experience clearly useful without requiring users to leave the tool. `config/promotions.example.json` documents a future integration shape and is not loaded by the current frontend.

## Content expansion plan

- Best portable power station for apartment power outage
- Best portable power station for Wi-Fi router
- Best portable power station for CPAP
- Portable power station safety checklist
- Apartment outage preparation checklist
- Hurricane season apartment power outage kit
