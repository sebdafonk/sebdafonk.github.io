# DAFONK website

Static site for https://sebdafonk.github.io/ (GitHub Pages, no build step).

- `index.html`: software, install, donate
- `music.html`: albums, with the Bandcamp player loaded on request
- `style.css`, `strings.js`, `music.js`: look, string animation, player
- `software/`: one detail page per program, with its pictures in `assets/details/`
- `assets/`: logo, screenshots, album covers, fonts (SIL Open Font License, see `assets/fonts/OFL.txt`)

To update a version number or a download link, edit the matching `<article>` in `index.html` and the page in `software/`.
After a change to `style.css`, update its `?v=` number in the pages (first 8 characters of its SHA-1).
