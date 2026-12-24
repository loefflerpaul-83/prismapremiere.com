# prismapremiere.com

Source code and content for https://prismapremiere.com.

## Layout

| Path | Contents |
| --- | --- |
| `site/` | Everything the public can see. |
| `site/assets/images/` | Web-ready images |
| `site/assets/videos/` | Web-ready videos |
| `site/assets/css/main.css` | Shared styles |
| `site/assets/fonts/` | Jost, self-hosted (license in `OFL.txt`) |
| `scripts/add-media.sh` | Converts a photo or video and files it in the right folder |

There is no build step. The files in `site/` are the website.

## Publishing

The site is hosted on GitHub Pages. A push to `main` that changes `site/` publishes it
through `.github/workflows/publish.yml`. The domain is registered at GoDaddy.
To undo a change, revert its commit and push.

This repo is meant to be public. Keep drafts, unreleased media and private details out of it:
deleted files stay readable in the history.

## Adding media

    scripts/add-media.sh ~/Desktop/photo.jpg opening-night

Photos become WebP, 2400 px wide at most. Videos become MP4, 1920 px on the longest
side at most, with a poster image. Location and camera metadata is removed.
GIF and SVG files are copied as they are.
Keep originals outside the repo: GitHub blocks files over 100 MB.

## Before launch

Remove the `noindex` line from `site/index.html` so search engines can list the site.
