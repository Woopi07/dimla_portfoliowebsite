# John Clarence R. Dimla — OJT Portfolio

A static portfolio site (HTML + CSS + JS, no build step) for my on-the-job training.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Structure
- `index.html`: page layout (about, OJT overview, work, gallery, documents, contact)
- `css/style.css`: styles and color palette (`:root` variables)
- `js/main.js`: **edit here** to change work categories, photo captions and documents
- `assets/img/ojt/`: OJT photos (prefix = category: `net-`, `srv-`, `hw-`, `sys-`, `evt-`)
- `assets/docs/`: downloadable documents (CV, reports, etc.)

## Adding a document
1. Put the PDF in `assets/docs/`.
2. In `js/main.js`, find the `DOCS` list and set that item's `href`, e.g.
   `href: "assets/docs/Weekly_Reports.pdf"`.

## Adding a photo
Put the image in `assets/img/ojt/` and add a line to `PHOTOS` in `js/main.js`:
`["file-name.jpg", "network", "Caption here"]`.

## Publish on GitHub Pages
Repository → Settings → Pages → Deploy from branch → pick the branch and `/ (root)`.
