# Outage Power Calculator

A pure static SEO tool site for the long-tail topic:

`portable power station for apartment power outage calculator`

It is designed for Hostinger shared hosting, static hosting, or Hostinger Node.js hosting.

## Why this niche

- The search intent is practical and purchase-adjacent: users want to size a portable power station before buying.
- It supports Amazon Associates plus direct brand affiliate programs such as EcoFlow, Jackery, BLUETTI, Anker SOLIX, Goal Zero, CJ, Impact, ShareASale, and FlexOffers.
- It avoids unsafe claims by focusing on energy planning, device wattage, and buyer education.
- The site includes utility content, disclosure pages, contact/about pages, privacy policy, and clear navigation to support Google AdSense review quality.

## Deploy to Hostinger static hosting

1. Replace `https://your-domain.com` in `index.html`, guide pages, `sitemap.xml`, and `robots.txt`.
2. Replace placeholder affiliate URLs and Amazon tag `yourtag-20`.
3. Upload all files in this folder to Hostinger `public_html`.
4. In Hostinger File Manager, confirm `index.html` is directly inside `public_html`.
5. Add your final `ads.txt` after Google AdSense provides your publisher ID.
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

## Affiliate notes

- Do not hardcode Amazon prices unless they come from an approved Amazon API.
- Use button text like "Check Amazon options" or "View brand deals".
- Keep `rel="nofollow sponsored"` on paid or affiliate links.
- Maintain the affiliate disclosure page and visible footer disclosure.

## Content expansion plan

- Best portable power station for apartment power outage
- Best portable power station for Wi-Fi router
- Best portable power station for CPAP
- EcoFlow vs Jackery for apartments
- BLUETTI vs Anker SOLIX for outages
- Portable power station accessories checklist
- Hurricane season apartment power outage kit
