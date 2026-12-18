# umairinayat.github.io

Source for [umairinayat.github.io](https://umairinayat.github.io): a static
Next.js site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every
push to `main`.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static export in out/
```

## Editing content

| What | Where |
|---|---|
| Name, title, employer, links, headline stats | `src/data/siteConfig.ts` |
| Jobs, education, leadership | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Project write-ups (one page each) | `src/data/projectDetails.ts` |
| Skills | `src/data/skills.ts` |
| Awards, competitions, certifications | `src/data/achievements.ts` |
| About text | `src/sections/About.tsx` |
| Resume | `resume/Umair_Resume.tex` |

Colour palettes are defined in `src/app/globals.css` and listed in
`src/lib/palettes.ts`.

## Resume

```bash
cd resume
xelatex Umair_Resume.tex
cp Umair_Resume.pdf ../public/
```

## License

MIT, see `LICENSE`. Third-party code is listed in `THIRD_PARTY_NOTICES.md`.
