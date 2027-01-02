# AniZoryo — live website

Dark, mobile-first marketing site for the AniZoryo Android app. Pure HTML5 + CSS3 + vanilla JS, no build step, all paths relative.

Live at: https://kira4kamv-glitch.github.io/anichill-config/

## Files
- `index.html` — landing page (sticky nav, 3D hero, screenshots carousel, features, stats, install steps, FAQ, contact, CTA, footer)
- `privacy-policy.html` — Google AdMob/AdSense-friendly privacy policy
- `terms.html` — terms of service
- `disclaimer.html` — DMCA / third-party content disclaimer
- `contact.html` — contact channels page
- `404.html` — not-found page
- `app-ads.txt` / `ads.txt` — AdMob/AdSense placeholders (add publisher lines after approval)
- `robots.txt`, `sitemap.xml`, `.nojekyll`
- `assets/css/style.css` — shared theme, 3D text, phone mockups, carousel, legal pages
- `assets/js/main.js` — nav, reveal, tilt, carousel, counters, FAQ, optional Abacus click counters
- `assets/img/` — favicon.svg, apple-touch-icon.png, og-image.png, art posters
- `AniZoryo.apk` — current published APK served by the site (AniZoryo 7.0, versionCode 46)
- `AniChill.apk` — same 7.0 build kept as a fallback for old links
- `notices.json`, `notice-welcome.png` — in-app forced update notice (points old builds ≤45 to AniZoryo 7.0)

## Configured values
- APK link: `AniZoryo.apk` (AniZoryo 7.0, versionCode 46)
- Version badge: `v7.0`; size: `~4 MB`
- Email: frjass214@gmail.com
- Telegram: @aintnowayjass
- Instagram: @enxchill
- Canonical / OG / sitemap base: `https://kira4kamv-glitch.github.io/anichill-config/`
- Abacus namespace for site visits / download clicks: `kira4kamv-anichill`

## Remaining TODO after Google AdMob/AdSense approval
- `app-ads.txt`: replace placeholder with `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
- `ads.txt`: replace placeholder with `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
- Forced update notice (`notices.json`) targets builds with versionCode ≤ 45 and opens `AniZoryo.apk`; newer builds ignore it via `maxVersionCode`.

## Deploy
Commit the folder contents to `main` of `Kira4kamv-glitch/anichill-config` (GitHub Pages serves root). Update `sitemap.xml` / canonical URLs if a custom domain is connected later.
