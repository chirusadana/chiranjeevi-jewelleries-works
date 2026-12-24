# Chiranjeevi Jewelleries and Works: website

Plain HTML, CSS and JavaScript. No build step. Works on GitHub Pages.

## Put it online (GitHub Pages)
1. On github.com create a new **public** repository, e.g. `chiranjeevi-jewellers`.
2. Click **Add file → Upload files** and drag in everything from this folder (keep the `assets` folder). Commit.
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, Save.
4. After a minute the site is at `https://<your-username>.github.io/<repo-name>/`.

## Daily rates
Easiest: open `update-rates.html` on the live site, paste the market WhatsApp message, check the numbers, press Make rates.json, copy, and paste into `rates.json` on GitHub. Or open `rates.json` on GitHub, press the pencil icon, change the 24K number (₹ per gram) and the `updated` date. 22K is worked out automatically (24K × 22 ÷ 24), Commit. Or open `update-rates.html` on the live site, type the 24K rate, copy the text and paste it into `rates.json`. A town with no number shows "Call for today's rate".

## Photos
Put JPG files in `assets/photos/` with these names: `hero.jpg`, `service1.jpg`, `service2.jpg`, `service3.jpg`, `about.jpg`. Until a photo exists, a plain placeholder is shown. Keep each under 300 KB so phones load fast.

## Price history
`history.json` holds the RBI Table 35 figures. Add a new line each April for the year just ended.

## Later: your own domain
Buy a domain, then in Settings → Pages enter it under *Custom domain* and add the DNS records GitHub shows. Tick *Enforce HTTPS*.

## Please review
- The Telugu text was written by Claude: have a Telugu reader check it.
- The shop's rates are the owner's own figures and for customer understanding only.
- This is general information, not legal advice: check hallmarking, GST and weights-and-measures rules with a CA or local office.
