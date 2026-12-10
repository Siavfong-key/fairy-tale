# Little Tales

A calm, friendly story website for kids and parents. Search and filter short stories, read them in a pop-up reader, and listen with narration. Switch between English, Khmer and Chinese.

## Run it
Stories load with `fetch`, so open the site through a local server (not by double-clicking the file):

```
cd little-tales
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Structure
- `index.html` – page layout and styles
- `data/stories.json` – story data (title, category, age, minutes, text, cover, audio)
- `src/js/app.js` – starts the app and wires up events
- `src/js/stories.js` – loads, searches and filters stories
- `src/js/ui.js` – renders cards, filters and the reader; holds EN/KM/ZH text
- `assets/images/` – logo and story covers (SVG)
- `assets/audio/` – narration files

## Add a story
Add an object to `data/stories.json`, add a cover in `assets/images/`, and optionally an audio file path in `"audio"`. With no audio file, the Listen button uses the browser's built-in voice.

## Design
Palette: primary `#1C645D`, secondary `#DEF0E9`, accent `#E6B856`, background `#F4FAF7`. Fonts: Inter (English), Kantumruy Pro (Khmer), Noto Sans SC (Chinese).
