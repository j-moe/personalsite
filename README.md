# jacobmoe — portfolio site

A static site generated from one content file. Every work gets its own page at `/works/<id>/`, with search-engine and AI-readable metadata.

## Editing

1. Edit `assets/data.js`. All works, events, the About page and the hidden interview list are there.
2. Put media in `img/`, `scans/` and `og/`. Audio goes in `audio/` or, better, on external storage (see below).
3. Commit to `main`. GitHub Actions runs `node build.js` and publishes `dist/` to GitHub Pages within a minute or two.

To preview locally, run `node build.js`, then serve `dist/` (for example `npx serve dist`).

### Media fields on a work

```js
image:  "img/still.jpg",                              // hero, hover preview, share card
vimeo:  "https://vimeo.com/123456789",                // embedded player
audio:  [{ title: "Episode 3", src: "https://media.example.com/ep3.mp3" }],   // custom player; src can be a full URL
embeds: [{ title: "Episode 4", src: "https://w.soundcloud.com/player/?url=…", url: "https://soundcloud.com/…" }],
pages:  ["scans/text-01.jpg", "scans/text-02.jpg"],   // page viewer
pdf:    "scans/text.pdf",                              // or a PDF
```

Delete the `note: "placeholder audio"` lines and the demo files in `audio/` and `scans/` once real media is in.

## Search and AI

The build writes these for every page: title, description, canonical URL, Open Graph and Twitter card tags, and schema.org JSON-LD (Person, WebSite, and Movie, RadioSeries, ExhibitionEvent, Festival, ResearchProject, Book or CreativeWork per work, with your role on each). It also writes `sitemap.xml`, `robots.txt` and `llms.txt`, a plain-language map of the site for AI assistants.

Before launch, set `SITE.url` (and `SITE.domain`) in `data.js` to your domain.

Share cards (`og/<id>.jpg`, 1200×630) were rendered once. A new work without a card falls back to its `image`.

## Setup: GitHub Pages + Cloudflare for jacobmoe.net

The site runs on GitHub Pages, DNS and audio run on Cloudflare, and the domain stays with your current registrar.

### 1. Put the site on GitHub
1. Create a **public** repository, for example `jacobmoe-site`, and upload this folder's contents.
2. Go to Settings → Pages → Build and deployment → Source: **GitHub Actions**. The first build runs automatically.
3. Go to Settings → Pages → Custom domain: enter `jacobmoe.net` and save. `SITE.domain` in `data.js` is already set, so the build also writes the matching `CNAME` file.
4. Recommended: under your account's Settings → Pages, **verify** `jacobmoe.net`. This adds a TXT record and stops anyone else from claiming the domain on GitHub.

### 2. Move DNS to Cloudflare (free plan)
1. Create a Cloudflare account, click **Add a domain**, enter `jacobmoe.net` and choose the **Free** plan.
2. Cloudflare copies your existing DNS records. Delete any old A or CNAME records for `@` and `www` that point to a previous host, but keep any email (MX/TXT) records.
3. Cloudflare gives you two nameservers. At your registrar, replace the domain's nameservers with those two. You keep the registration where it is.
4. Wait for the domain to show **Active** in Cloudflare. This takes minutes to a few hours, and at most about a day.

### 3. Point the domain at GitHub Pages (in Cloudflare → DNS)
| Type | Name | Content | Proxy |
|---|---|---|---|
| A | @ | 185.199.108.153 | DNS only |
| A | @ | 185.199.109.153 | DNS only |
| A | @ | 185.199.110.153 | DNS only |
| A | @ | 185.199.111.153 | DNS only |
| CNAME | www | `<your-github-username>.github.io` | DNS only |

Keep these set to **DNS only** (grey cloud) so GitHub can issue the site's HTTPS certificate. Once it has, tick **Enforce HTTPS** in the repository's Pages settings, which can take up to 24 hours to appear. GitHub redirects `www.jacobmoe.net` to `jacobmoe.net` automatically.

### 4. Audio on Cloudflare R2
1. In Cloudflare, open **R2 Object Storage** and switch it on. Cloudflare may ask for a payment method even if you stay within the free allowance of 10 GB.
2. Click **Create bucket**, name it `jacobmoe-media` and use the default location.
3. In the bucket's **Settings → Custom Domains**, click **Add**, enter `media.jacobmoe.net` and choose **Connect Domain**. Wait until the status says **Active**.
4. Upload your MP3s in folders, for example `audio/peripheral-soundings/ep01.mp3`.
5. In `data.js`, use the full address as each track's `src`:
   `{ title: "Episode 1: Kimolos", src: "https://media.jacobmoe.net/audio/peripheral-soundings/ep01.mp3" }`

Export speech at 96–128 kbps mono MP3, which is about 45–60 MB per hour. Thirty hours comes to roughly 1.5 GB, well inside the free tier, and listening costs nothing in bandwidth. Don't use the bucket's `r2.dev` address on the live site: Cloudflare rate-limits it and intends it for testing only.

## Audio storage

GitHub Pages sites are limited to 1 GB and files over 100 MB are blocked, so long recordings belong on R2 (above). Images and page scans can stay in the repository.
