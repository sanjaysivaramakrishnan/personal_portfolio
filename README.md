# Sanjay Sivaramakrishnan M — Portfolio

A personal portfolio for AI/ML engineering roles. Minimal and technical: near-black
canvas, amber accent, monospace metadata, and a ⌘K command palette.

## Stack

- **Next.js 15** (App Router, static generation)
- **TypeScript**
- **Tailwind CSS** with CSS-variable theming (dark-first, light toggle)
- **Framer Motion** for reveal and palette animations
- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (meta)

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # production build
```

## Where the content lives

Everything a human would want to edit is in two files:

| File | Contains |
| --- | --- |
| `lib/site.ts` | Name, links, availability, proof stats, principles, skills, timeline, certifications |
| `lib/projects.ts` | The five case studies: TL;DR, problem, constraints, architecture, decisions, shipped, specs, evaluation plan, next steps |

Adding a project is one object in `lib/projects.ts`. The home page, `/work` index,
`/work/[slug]` route, sitemap, robots, and command palette all derive from that array —
no other file needs to change.

## Deploying to Vercel

1. Push this directory to a Git repository.
2. Import it at [vercel.com/new](https://vercel.com/new). The framework is detected
   automatically; no build settings are needed.
3. Set one environment variable so canonical URLs, `sitemap.xml`, and OG metadata point
   at the real domain:

   ```
   NEXT_PUBLIC_SITE_URL = https://your-domain.example
   ```

4. Deploy. Add the custom domain under **Project → Settings → Domains** if you have one.

Or from the CLI:

```bash
npm i -g vercel
vercel            # preview deployment
vercel --prod     # production
```

## Regenerating the résumé PDF

`public/resume.pdf` is printed from the `/resume` route so the web and PDF versions stay
in sync. After editing `app/resume/page.tsx`:

```bash
npm run build && npx next start -p 3000
# in another shell, on Windows:
& "C:\Program Files\Google\Chrome\Application\chrome.exe" `
  --headless=new --disable-gpu --no-pdf-header-footer `
  --virtual-time-budget=8000 `
  --print-to-pdf="public/resume.pdf" `
  "http://localhost:3000/resume"
```

On macOS/Linux the flag is `--print-to-pdf` and the binary is `google-chrome` or
`chromium`. The `.no-print` class hides the site header and footer from the output.

## Honest-content policy

The case studies deliberately contain an **Evaluation plan** instead of invented numbers.
Where you have real measurements, add them to the `evaluation` rows in `lib/projects.ts`
and update the corresponding `stats` — the "Not yet measured" callout in
`app/work/[slug]/page.tsx` should be removed only once at least one metric is real.

## Notes

- `public/resume.pdf` includes a phone number and is publicly fetchable. Remove `site.phone`
  from `app/resume/page.tsx` if you would rather not expose it.
- The `⌘K` / `Ctrl+K` palette also opens with `/` when focus is not in a text field.
