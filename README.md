# Marie Curie — Beyond the Elements

**Tagline:** *A Life That Changed the World of Science.*

An editorial, museum-inspired Single Page Application (SPA) biography dedicated to **Marie Skłodowska Curie** (1867–1934), chronicling her early life in Warsaw, clandestine education, scientific collaboration with Pierre Curie, discoveries of polonium and radium, two Nobel Prizes, original scientific publications, archival photography, and lasting legacy.

---

## Project Structure

```text
Marie-Curie-Website/
│
├── index.html                  # Semantic HTML5 SPA markup
│
├── css/
│   ├── style.css               # Core editorial design system & layout
│   ├── animations.css          # Reveal transitions, ticker & reduced-motion support
│   └── responsive.css          # Laptop, tablet & smartphone breakpoints
│
├── js/
│   ├── main.js                 # Intersection Observer, hero particles, live ticker & modal
│   ├── navigation.js           # Smooth SPA scrolling, scroll-spy, mobile menu & scroll-top
│   ├── gallery.js              # Theme filters & accessible lightbox viewer
│   ├── timeline.js             # Interactive Chart.js career milestone chronology
│   └── visitor-counter.js      # Browser-local visitor counter (localStorage demo)
│
├── images/
│   ├── hero/                   # Hero portrait
│   ├── biography/              # Early life & Pierre Curie portraits
│   ├── research/               # Laboratory & apparatus photographs
│   ├── gallery/                # Nobel, Solvay Conference & WWI "Petite Curie" archive
│   └── books/                  # Biographical book covers
│
└── README.md
```

---

## Implemented Features

- **Editorial Design System:** Deep Midnight Navy (`#101C2C`), Scientific Teal (`#287C80`), Warm Ivory (`#F5F0E7`), Antique Gold (`#C5A46D`), and Charcoal (`#292D32`) paired with `Playfair Display` and `Inter`.
- **Sticky Navigation & Scroll-Spy:** Custom `MC` monogram, smooth section navigation without reloads, active section highlighting, and accessible mobile hamburger menu.
- **Visitor Counter (`localStorage`):** Displays a browser-local visit count beside the brand logo; increments once per new browser session and never on section navigation. *(Note: A shared backend service would be required for global cross-user analytics.)*
- **Interactive Career Milestone Chart:** Powered by Chart.js (`1891–1934`) plotting verified historical milestones across four career phases with interactive milestone inspection.
- **Scientific Research & Nobel Breakdown:** Illustrated pitchblende-to-radium fractionation schematic, quartz piezoelectrometer principle, and official 1903 Physics & 1911 Chemistry Nobel citations.
- **Original Works vs. Biographies:** Clearly separates Marie Curie's primary French scientific publications (*Recherches sur les substances radioactives*, *Traité de radioactivité*, *Radioactivité*) from secondary biographies (*Madame Curie*, *Obsessive Genius*, *Radioactive*), complete with modal detail sheets.
- **Archival Gallery & Lightbox:** Filterable historical photograph grid with keyboard-accessible lightbox (`ArrowLeft`, `ArrowRight`, `Escape`) and public-domain credits.
- **Live Scrolling Information Ticker:** Continuously displays current date, real-time clock, and visitor coordinates via the HTML5 Geolocation API (with `"Location unavailable"` fallback if declined or unsupported).
- **Interactive Sitemap & Floating Scroll-to-Top Button.**

---

## Running Locally

Open `index.html` directly in a modern browser, or serve the workspace directory with any static HTTP server:

```bash
python -m http.server 8080
```

*(Serving over HTTP/HTTPS is recommended so HTML5 Geolocation and external scripts behave consistently across browsers.)*
