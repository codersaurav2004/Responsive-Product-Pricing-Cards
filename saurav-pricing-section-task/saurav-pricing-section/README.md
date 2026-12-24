# Plans & Pricing — Task

A responsive three-plan pricing section built with HTML, CSS, and vanilla JavaScript.

## Features
- Starter, Pro, and Team plans with fictional prices and features.
- Monthly / Yearly billing switch.
- Popular and Best Value corner ribbons.
- CSS transition and transform hover effects.
- Responsive layout and keyboard-visible focus styles.

## How the toggle works
Prices and billing notes are stored in HTML `data-*` attributes. JavaScript reads those attributes when a billing button is clicked, updates the displayed values, and changes the active button's styling and `aria-pressed` state. The yearly Pro and Team rates are lower than their monthly rates.

## Run locally
Open `index.html` in a browser. No build tools are required.

## Publish with GitHub Pages
1. Create a public GitHub repository and upload `index.html`, `style.css`, `script.js`, and `README.md`.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. After publishing, copy the live URL displayed in the Pages section.

## Screenshots
Capture the page once with Monthly selected and once with Yearly selected. The screenshot files can be uploaded to the repository alongside the code.
