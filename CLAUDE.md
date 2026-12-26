# Working on this site

- Static HTML and CSS in `site/`. No framework or build step unless Paul asks for one.
- Work on a branch and open a pull request for new pages or redesigns. Small edits Paul has
  spelled out can go straight to `main`. `main` is the public site (GitHub Pages).
- Run every photo and video through `scripts/add-media.sh`. Never commit camera originals.
- Give images `alt`, `width` and `height`. Give videos a `poster` and `preload="none"`,
  or `autoplay muted loop playsinline` for silent background clips.
- Use root-relative links (`/assets/...`). Check pages at phone width.
- Do not invent facts, quotes, dates or prices. Ask Paul for missing copy.
- Copy style: direct, no em dashes, no marketing filler.
- Never commit passwords, API keys or tokens.
- The repo is meant to be public. Do not commit drafts, unreleased media or private details.
- Brand (from the PRISMA Premiere LLC brand book): the name is written PRISMA Premiere LLC. It is a boutique
  strategic consulting firm for luxury and founder-led businesses. Colors are the variables in `main.css`, in
  these proportions: background 60%, text 25%, logo 10%, accent 5%. Never put light words on the accent.
  The logo is the PP symbol with its wordmark, in the files named `logo-*`. Fonts, from the mission
  statement artwork: Cormorant Garamond (headlines) and Jost (everything else). The mission statement in the About
  section is Paul's wording, em dash included. Motto: The Art of Seeing Differently.
- When `main.css` changes, raise the `?v=` number on its link in every page.
