# Little Tales

Kids & parents story website (HTML, Tailwind CSS via CDN, JavaScript, JSON, Fetch API).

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
- style.css - colors (light/dark) and small components
- assets/images, assets/audio - put pictures and recorded audio here

Favorites, reading progress, text size, language and theme are saved in localStorage on the device only.

## Features
Home with story of the day + random story · categories, search and age filter · page-by-page reader · audio with pause/volume/speed and auto-read · text size and easy-read mode · favorites, continue reading, finished badges · quizzes with stars and badges on the Progress page · More like this · share link and print · screen-time reminder (10/20/30 min or off) · dark mode · English/Khmer/Chinese.

Navbar: Home, Explore Stories, Favorites, Subscription. About, Contact and Progress are linked from the footer.

Home hero image: assets/images/hero.jpg (replace with your own picture).
