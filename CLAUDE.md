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
- Brand, from the PRISMA Premiere LLC brand book and Padmasri's brand story: the name is written PRISMA Premiere LLC,
  or PRISMA Premiere in running text. The logo is the PP symbol (files `logo-horizontal` and `logo-stacked-reversed`).
  Colors are the variables in the current `main-*.css`: page 60%, ink 25%, brand 10%, accent 5%. No light words on the
  accent, and the rule color is for thin lines only. Fonts are Cormorant Garamond (headlines) and Jost (everything else).
  Motto: The Art of Seeing Differently. The brand story on the home page is Padmasri's wording, em dash included.
- Never edit a published stylesheet. Browsers can hold an old page for 10 minutes, and it breaks if its styles change.
  Copy `main-21.css` to the next number, edit the copy and update the link in every page. Keep the previous file
  (for now `main-20.css`, which needs the Bodoni Moda and Figtree fonts) and delete older ones.
