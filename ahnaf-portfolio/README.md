# Ahnaf — personal portfolio

A single-page portfolio built with plain HTML, CSS, and JavaScript. There is no build step, package manager, framework, or runtime dependency. The page uses Google Fonts when an internet connection is available and falls back to local font stacks otherwise.

## Run locally

1. Extract the ZIP file.
2. Open the `ahnaf-portfolio` folder in your editor.
3. Start a local server from that folder:

   ```bash
   python3 -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.

You can also open `index.html` directly, but a local server is recommended for testing navigation and future edits.

## Make it yours

### 1. Update your details

Open `content.js`. Edit the `profile` fields:

- `name`, `role`, and `location`
- `heroLine1`, `heroLine2`, and `heroIntro`
- `about`, `aboutSignoff`, and `contact`
- `email`, `github`, `linkedin`, and `resume`

The social and contact links are intentionally blank because no public URLs or email address were provided. Add real links before publishing. A link is shown only after you add a valid URL. For a resume, put the PDF in `assets/` (for example `assets/resume.pdf`) and set `resume` to that relative path.

### 2. Edit projects

Each entry in the `projects` array inside `content.js` controls one work item. Update its `name`, `description`, `stage`, `role`, `tech`, and `url`. The URL fields are blank by default; add the actual public project URL when one exists. The small previews are CSS/HTML illustrations, not screenshots of shipped products.

The `visual` value selects one of the built-in previews: `velmora`, `openmark`, `loyalty`, or `avatar`. To add a new preview, add a matching entry to `projectVisuals` in `script.js`.

### 3. Change the look

Open `styles.css`. The main palette and font stacks are declared near the top in `:root`:

- `--paper`: warm page background
- `--paper-light`: project section background
- `--ink`: main text and dark section
- `--accent`: rust-red accent
- `--display`, `--body`, and `--mono`: typography

The layout includes responsive breakpoints for tablet and mobile. The mobile menu, anchor navigation, active-section state, and reduced-motion preference are handled in `script.js` and `styles.css`.

## Files

```text
ahnaf-portfolio/
├── index.html
├── styles.css
├── content.js
├── script.js
├── README.md
└── assets/
    └── favicon.svg
```

## Before publishing

Replace the contact placeholders with real details, confirm every project description and status, and add live links only for work that is public. No performance claims, client names, or project metrics have been invented for this starter.
