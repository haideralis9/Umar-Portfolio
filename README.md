# Umar Shabbir — Head Barista portfolio

    npm install
    npm run dev               # local preview
    npm run build             # production files in dist/
    SINGLE=1 npm run build    # one self-contained dist/index.html

## Updating content
Edit only `src/data/portfolioData.js`.

- **Images:** replace the files in `src/assets/` (keep the names, update width/height).
  The hero portrait must be a transparent PNG/WebP cropped to the person, bottom-aligned.
  The hero is tuned for its 508 x 785 ratio.
- **CV / cover letter:** put PDFs in `public/assets/documents/` and set `about.documents[].file`.
- **Social links:** `social.linkedin`, `social.instagram`.
- **Hidden sections:** add items and set `visible: true`.
- **Contact form:** appears only when `contact.formEndpoint` is a real form service.
- **Before going public:** confirm each company (`confirmed: true`), then set `previewMode: false`.
