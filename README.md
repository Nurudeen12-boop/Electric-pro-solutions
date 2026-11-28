# Electric Pro Solutions: website

A one-page, white-and-gold website. Plain HTML, CSS and JavaScript: **no build step, no installs**.

```
index.html        the whole page
css/styles.css    all styling (gold colour is --gold at the top)
js/main.js        interactions + contact numbers
images/           optimised project photos, logo, favicon
```

## Deploy on Vercel

**Option A: GitHub (recommended)**
1. Put everything in this folder (with `index.html` at the top level) into a GitHub repo.
2. On vercel.com choose **Add New → Project**, import the repo.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Click **Deploy**.

**Option B: drag and drop**
Install the Vercel CLI (`npm i -g vercel`), open a terminal inside this folder and run `vercel --prod`.

## Change things later
- **Phone / email**: search for `07040431992` and `Aduajamiu97@gmail.com` in `index.html`.
- **WhatsApp number**: `WHATSAPP_NUMBER` at the top of `js/main.js` (international format, no "+": 09017375769 → `2349017375769`).
- **Photos in the book / slider**: edit the `PHOTOS` list in `js/main.js` and drop new images into `images/` (about 1200px on the long side keeps the site fast).
- **Services text**: the `svc-panel` blocks in `index.html`.

## What was built from the client's answers
Business name, description, 6–10 years' experience, services (house wiring, installations, repairs and fault finding, solar and inverter, lighting, commercial and industrial), Dalarose licensed electrical contractors, service area (within Nigeria), working hours 8 AM – 7 PM, phone 07040431992, WhatsApp 09017375769, email Aduajamiu97@gmail.com, colours white and gold.
No contact form and no emergency feature, as requested.
