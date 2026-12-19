# Peter Gado — Portfolio Card

A single-page static portfolio card for Peter Gado, Software Engineer.

## Features

- Responsive profile card (stacked on mobile, two-column on desktop)
- Light and dark themes with a toggle that respects the system preference and persists the choice
- Skills list
- GitHub and LinkedIn links
- "Save contact" button that downloads a vCard 3.0 file (`peter-gado.vcf`)

## Files

- `index.html` — page markup and theme bootstrap script
- `style.css` — styles, theme variables, and responsive layout
- `script.js` — theme toggle and vCard download logic

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
