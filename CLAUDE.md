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
- Brand: name is written PRISMA Premiere LLC. The logo is the PP symbol from the brand book (files `logo-horizontal-mono`
  and `logo-stacked-reversed`). Paul kept the green look instead of the brand book's navy palette. Colors are the variables in
  the current `main-*.css`; brass is never used for small text on ivory. Fonts are Bodoni Moda (headlines) and Figtree (everything else). Motto: The Art of Seeing Differently.
  The mission statement in the About section is Paul's wording, em dash included.
- Never edit a published stylesheet. Browsers can hold an old page for 10 minutes, and it breaks if its styles change.
  Copy `main-20.css` to the next number, edit the copy and update the link in every page. Keep the previous file
  (for now `main.css`) and delete older ones.
