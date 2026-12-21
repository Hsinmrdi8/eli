# h·e — Birthday Time Capsule

A lightweight, mobile-first, statically exported Next.js (App Router + TypeScript + Tailwind CSS) birthday time-capsule web app with client-side AES-256-GCM encryption so it can be safely hosted on a public GitHub Pages repository.

---

## 1. Editing Content, Voice & Photos

All private content lives inside `raw/` (which is gitignored and never committed).

1. **Edit your letter, dates, and 24 keepsakes:**
   Open `raw/content.json` and update:
   - `partnerName`, `toName`, `fromName`
   - `heroPhotoCaption`, `mini1Caption`, `mini2Caption`
   - `birthDateISO` & `anniversaryISO`
   - `letterTitle`, `letterParagraphs`, `letterSignature`
   - `homeAppUrl`
   - `keepsakes` (24 cards)

2. **Optional private voice note:**
   Drop an MP3 file at `raw/voice.mp3`. If present, `npm run encrypt` automatically encrypts it into `public/data/voice.enc` and the custom audio player appears on the page.

3. **Optional private Polaroid photos (`raw/photos/`):**
   Drop up to 3 photos in `raw/photos/` (`.jpg`, `.jpeg`, `.png`, or `.webp`):
   - `raw/photos/hero.<ext>` — main Polaroid at the top of the letter
   - `raw/photos/mini1.<ext>` — first small photo at the bottom of the letter
   - `raw/photos/mini2.<ext>` — second small photo at the bottom of the letter

   If present, `npm run encrypt` encrypts them into `public/data/photo-hero.enc`, `public/data/photo-mini1.enc`, and `public/data/photo-mini2.enc`. If omitted, vintage cream placeholders are shown.

4. **Set your passphrase & encrypt:**
   Create `.env.local` (also gitignored):
   ```env
   GIFT_PASSPHRASE=your-secret-passphrase
   ```
   Or pass it directly via CLI:
   ```bash
   npm run encrypt -- --pass "your-secret-passphrase"
   ```
   This generates:
   - `public/data/content.enc` (PBKDF2-SHA256, 150,000 iterations, AES-256-GCM)
   - `public/data/voice.enc` (if `raw/voice.mp3` exists)
   - `public/data/photo-hero.enc`, `photo-mini1.enc`, `photo-mini2.enc` (if matching files exist in `raw/photos/`)

   > **Note:** A sample `public/data/content.enc` encrypted with passphrase `test1234` is included out-of-the-box for previewing.

---

## 2. Local Preview & GitHub Pages Deployment

### Local Development
```bash
npm install
npm run dev
```
Visit `http://localhost:3000/k/22122002/`.

### Static Export Preview
```bash
npm run build
npx serve out
```

### Deploy to GitHub Pages
1. Push this repository to GitHub (`main` branch).
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` automatically builds `out/` and deploys it on every push to `main`.
   - By default, it sets `NEXT_PUBLIC_BASE_PATH="/<repo-name>"` when deploying to `username.github.io/<repo-name>`.

---

## 3. Switching to Custom Domain (`he-app.ir`)

Once your custom domain is ready:

1. Create `public/CNAME` containing:
   ```
   he-app.ir
   ```
2. Set `NEXT_PUBLIC_BASE_PATH` to empty (`""`).
   - The included `.github/workflows/deploy.yml` automatically detects `public/CNAME` and sets `NEXT_PUBLIC_BASE_PATH=""` for the build.
3. Configure your DNS records for `he-app.ir` to point to GitHub Pages and enable **Enforce HTTPS** in repository settings.
