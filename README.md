# Little Tales

Kids & parents story website (HTML, compiled Tailwind CSS, JavaScript, JSON, Fetch API).

## Run
Stories load with `fetch`, so open the site through a local server (not by double-clicking):

    cd little-tales
    python -m http.server 8000     # then open http://localhost:8000

## Structure
- index.html - layout, navbar, footer
- data/stories.json - all stories (add a story here; add `km`/`zh` text for translations)
- src/js/stories.js - categories + loads stories.json
- src/js/ui.js - page templates, reader, audio, quiz
- src/js/app.js - language strings, state, routing, start-up
- tailwind.css - compiled Tailwind CSS (utilities + our colors and components). Do not edit by hand
- assets/images, assets/audio - put pictures and recorded audio here

Favorites, reading progress, text size, language and theme are saved in localStorage on the device only.

## Features
Home with story of the day + random story · categories, search and age filter · page-by-page reader · audio with pause/volume/speed and auto-read · text size and easy-read mode · favorites, continue reading, finished badges · quizzes with stars and badges on the Progress page · More like this · share link and print · screen-time reminder (10/20/30 min or off) · dark mode · English/Khmer/Chinese.

Navbar: Home, Explore Stories, Favorites, Subscription. About, Contact and Progress are linked from the footer.

Home hero image: assets/images/hero.jpg (replace with your own picture).

## Tailwind CSS
The site uses a compiled Tailwind CSS file (`tailwind.css`), not the Tailwind CDN. It is already built, so just open the site.
To change styles, edit `src/css/input.css` (or the classes in `index.html` / `src/js/*.js`), then rebuild:

    npm install
    npm run build      # writes tailwind.css  (use `npm run watch` while editing)

Tailwind settings are in `tailwind.config.js`.

Social links (footer): edit the `SOCIAL` addresses at the bottom of `src/js/ui.js` to your own Facebook, Instagram and YouTube pages.

Story pictures: assets/images/stories/<story-id>.svg. Each story in data/stories.json has an "img" path - replace a file (or point "img" to your own .jpg/.png) to change a picture.

### Changing a story picture
Pictures live in `assets/images/stories/`. Each story in `data/stories.json` has an `"img"` path.
To swap a picture: replace the file with one of the same name, or change `"img"`. Refresh the page; no build needed.
Pictures are shown in full (not cropped) on a blurred copy of themselves; the sizes are `.story-art` (cards) and `.hero-art` (story page) in `src/css/input.css`.

## Logo
`assets/logo/`: `logo-mark.svg` (the icon), `logo.svg` (icon + name), `favicon.svg`, and two other ideas (`logo-concept-b.svg` star, `logo-concept-c.svg` rabbit). The site draws the logo from the `LOGO` constant at the bottom of `src/js/ui.js`; paste another concept's SVG there to switch it in the navbar and footer. `logo.svg` uses the Playfair Display font for the name.
