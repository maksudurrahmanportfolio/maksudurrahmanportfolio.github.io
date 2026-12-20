# Maksudur Rahman — portfolio

This is the personal site of Maksudur Rahman, Dhaka, Bangladesh.

- **Design:** "Forest Modernism · Canopy". It uses forest green and warm ivory, a brass accent for the CV, and the Spectral and Commissioner typefaces.
- **How it's built:** Next.js 16 (App Router), React 19 and TypeScript, exported as a fully static site.
- **Output:** `npm run build` writes plain HTML, CSS, a little JavaScript, the images and the CV PDF to `out/`. Any static host can serve that folder.
- **No back end:** no server, database, analytics or cookies.

## Run it locally

You need **Node.js 20.9 or newer**; the current LTS is recommended. There are two ways to get it.

**Use the copy already on this computer.** A portable Node.js LTS is in `J:\8. PortfolioWEB\.tools\node-v26.15.0-win-x64`. To use it in the current PowerShell window:

```powershell
$env:Path = "J:\8. PortfolioWEB\.tools\node-v26.15.0-win-x64;" + $env:Path
```

**Or install Node.js LTS permanently.** Either run the command below or use the installer from nodejs.org.

```powershell
winget install OpenJS.NodeJS.LTS
```

Then run these commands in this folder.

Install the packages (first time only):

```powershell
npm install
```

Start the development server with live reload at http://localhost:3000:

```powershell
npm run dev
```

Build the production site into `out/`:

```powershell
npm run build
```

Serve `out/` at http://localhost:4173:

```powershell
npm run preview
```

To check the code, run `npm run lint` (ESLint) and `npm run typecheck` (TypeScript). `npm run build` also type-checks.

## Where things are

```
site/
├─ public/
│  ├─ cv/Maksudur-Rahman.pdf      the downloadable CV (no phone number)
│  ├─ img/                        the portrait as AVIF, WebP and JPEG at three widths each
│  ├─ img/moments/                the My moments photos, as WebP at up to three widths each
│  └─ link-preview.jpg            the picture LinkedIn, WhatsApp and others show with a shared link (1200 × 630)
├─ src/
│  ├─ app/                        layout and metadata, the page, 404, sitemap, robots, manifest, icons
│  ├─ components/                 one component per section, each with its own CSS Module
│  ├─ content/profile.ts          ALL text on the site: the single source of truth
│  ├─ content/moments.json        the sizes of the My moments photos (written by make_moments.py)
│  ├─ lib/                        site settings, URL helpers, structured data (JSON-LD)
│  └─ styles/tokens.css           colours, type scale, spacing and motion
├─ scripts/serve-out.mjs          zero-dependency preview server for out/
└─ .github/workflows/deploy.yml   automatic deployment to GitHub Pages
```

## Common edits

- **Text.** Edit `src/content/profile.ts`. Every section reads from it.
- **A new job.** In `profile.ts`, update Work experience, the hero's facts, and `jobTitle` and `employer`
  under `person` (search engines read those two). The site's title, its description and the link-preview
  picture name no job, so they stay as they are.
- **A new CV.**
  1. Make a copy without your phone number, and set its PDF title to "Maksudur Rahman" (PDF viewers show the title as the CV's name). The site's copy must never show your phone number.
  2. Save it as `public/cv/Maksudur-Rahman.pdf`, replacing the old one. Browsers save the download as "Maksudur Rahman.pdf".
  3. Update `sizeLabel` (and `pages`) in `src/lib/site.ts`, so the size screen readers announce with "Download CV" stays accurate.
- **A new portrait.**
  1. Replace the files in `public/img/`, keeping the same names and sizes:
     - 2:3 crops at 480, 720 and 900 px wide, for tablets and desktops;
     - 4:5 crops at 480, 800 and 1000 px wide, for phones.
  2. Update `portraitAlt` in `profile.ts`.
  3. Run `J:\8. PortfolioWEB\.tools\preview\make_link_preview.py`. It makes a new `public/link-preview.jpg`
     from the 2:3 portrait: the photo alone, centred, because WhatsApp and others show only its middle square.
  4. The browser-tab icons are cut from the portrait too: make new `src/app/icon.png` (512 px, round),
     `src/app/apple-icon.png` (180 px, square) and `src/app/favicon.ico` (16, 32 and 48 px).
- **A photo in My moments.**
  1. Put the original in `J:\8. PortfolioWEB\img up`.
  2. Add a line for it to `PHOTOS` in `J:\8. PortfolioWEB\.tools\moments\make_moments.py`: the file name, a short
     slug such as `hackathon-2027`, and any options. `blur` hides part of a photo, such as an ID card; `crop`
     keeps only part of it, everywhere on the site; `rotation: False` fixes a photo that shows sideways because
     its camera tag is wrong.
  3. Run the script. It writes WebP copies to `public/img/moments/`, without location, camera or date data, and
     their sizes to `src/content/moments.json`:
     ```powershell
     & "J:\8. PortfolioWEB\.tools\pwenv\Scripts\python.exe" -I "J:\8. PortfolioWEB\.tools\moments\make_moments.py" "J:\8. PortfolioWEB\img up"
     ```
  4. In `src/content/profile.ts`, add the slug to `moments` with its `alt` (what the photo shows, for screen
     readers) and its `caption` (shown on hover and in the larger view). If its frame would cut off a face, add
     a `focus`, the point to keep in view: `"50% 30%"` is the middle, 30% of the way down.
  5. Place the slug in `collage`, in the same file. The collage is rows of twelve columns: give the photo its
     `columns`, and the columns in a row must add up to twelve. Each frame has the row's height, so the photo is
     cropped to the frame around its focus point; the larger view always shows it whole. Photos that must never
     be cropped, such as cards with text to their edges, go in a set (`photos` instead of `photo`): they share
     their columns, each at its own shape, and give the row its height. On phones the collage has six columns:
     `phone` gives the photo's columns there and its frame's shape (width ÷ height); photos side by side on a
     phone need the same `phone` values.
  6. Run `npm run build`. It stops and names the row or photo if one is missing, unknown, left out of the collage,
     used twice, or a row does not add up.
- **Colours, type and spacing.** Edit `src/styles/tokens.css`.

## Deploy

### Before the first deploy

1. **Check every detail in `src/content/profile.ts`.** Make sure it is current and confirmed.
2. **Check the CV.** Make sure `public/cv/Maksudur-Rahman.pdf` is the version you want anyone to download. It is public on the site, and in the repository too if the repository is public.
3. **Choose the address and set `NEXT_PUBLIC_SITE_URL` to it.** For example, https://maksudurrahmanportfolio.github.io (the address in use) or a domain of your own. Canonical links, the link preview, `sitemap.xml` and `robots.txt` are all built from it.

> **Publish only this `site/` folder.** The parent folder holds private files, such as the full CVs and the original photos. Never upload it.

### Option A: GitHub Pages (workflow included)

1. **Create a public repository on GitHub.**
   - Name it `<owner>.github.io` to publish at https://<owner>.github.io/. This site lives in the free organization
     `maksudurrahmanportfolio` as `maksudurrahmanportfolio.github.io`, so it publishes at https://maksudurrahmanportfolio.github.io/.
   - Any other name works too. For example, `portfolio` would publish at https://maksudurrahmanportfolio.github.io/portfolio/.
   - The workflow detects the address and any sub-folder from the Pages settings, so no further setup is needed.
2. **Push this folder as the repository root.** Run each command in order.

   Go to the site folder:
   ```powershell
   cd "J:\8. PortfolioWEB\site"
   ```
   Start a repository on the `main` branch:
   ```powershell
   git init -b main
   ```
   Stage every file:
   ```powershell
   git add .
   ```
   Make the first commit:
   ```powershell
   git commit -m "Portfolio site"
   ```
   Connect it to the GitHub repository:
   ```powershell
   git remote add origin https://github.com/maksudurrahmanportfolio/maksudurrahmanportfolio.github.io.git
   ```
   Upload it:
   ```powershell
   git push -u origin main
   ```
3. **Turn on GitHub Actions publishing.** In the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. **Push to publish.** Every push to `main` now lints, builds and publishes the site in about 1–2 minutes. The **Actions** tab shows progress.

**Custom domain.**
1. Add the domain under **Settings → Pages → Custom domain**.
2. Create the DNS records GitHub shows you.
3. Push again (or re-run the workflow), so links and the preview image use the new address.

The workflow picks the domain up automatically, and with Actions deployment you don't need a CNAME file. To override the detected address, add a repository variable `SITE_URL` (and `BASE_PATH` for a sub-folder) under **Settings → Secrets and variables → Actions → Variables**.

### Option B: Netlify

- **Quickest:** set `NEXT_PUBLIC_SITE_URL` (for example, in a `.env.local` file; see `.env.example`). Then run `npm run build` and drag the `out` folder onto https://app.netlify.com/drop.
- **Or connect the GitHub repository:** set the build command to `npm run build`, the publish directory to `out`, and the environment variable `NEXT_PUBLIC_SITE_URL`.

### Option C: Vercel or Cloudflare Pages

Import the repository. Set the build command to `npm run build`, the output directory to `out`, and the environment variable `NEXT_PUBLIC_SITE_URL`.

### After deploying

- Open the site on a phone and on a laptop, and download the CV once from each.
- Paste the address into LinkedIn's Post Inspector (https://www.linkedin.com/post-inspector/) to check the link preview.
- Add the address to your LinkedIn, GitHub and Google Scholar profiles.
- Optional: add the site to Google Search Console and submit `/sitemap.xml`.

## Privacy

The site shows only professional details:
- name, role and city;
- the professional email address;
- LinkedIn, GitHub and Google Scholar.

It also shows the photos in My moments. They are web copies without location, camera or date data.

It never shows identity documents, date or place of birth, religion, blood group, phone numbers, street addresses or referees' details. It has no analytics, no cookies and no third-party scripts, and the fonts are served from the site itself.
