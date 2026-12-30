# AYAMBA NDIP ANGE MERVEILLE — Portfolio

## Run locally
1. Extract this ZIP.
2. Open the `ayamba-portfolio` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the Live Server extension.
4. No npm install or build command is required. This is a static HTML/CSS/JavaScript portfolio.

## Included project screenshots
The `assets` folder contains the screenshots supplied for:
- TUTOR237
- ZENO
- Merry & Bright

Select any screenshot in the Projects section to view it larger. The lightbox supports previous/next navigation and the Escape key.

## Add another project
Open `script.js` and find the `projects` array. Copy one project object and add it before the closing `];`.
Change its:
- `title`
- `category`
- `description`
- `technologies`
- `screenshots` (put image files in `assets` and use paths such as `assets/my-project.png`)
- `link` (optional; use an empty string if the project has no public link)

Save the file and refresh the browser.

## Before publishing
- Check the contact email in `index.html` and change it if needed.
- Add public project URLs to the `link` values in `script.js` if available.
- Keep the `assets` folder together with `index.html`, `style.css` and `script.js` when uploading to GitHub or hosting.
