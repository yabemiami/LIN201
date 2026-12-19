# LIN 201 Introduction to Linguistics: lecture slides

Lecture slides for LIN 201 (Miami University, Prof. Tomoyuki Yabe) as web pages, one per chapter of Fromkin, *An Introduction to Language* (11e).

- `index.html`: course home with links to each chapter
- `chapters/NN-name.html`: one page per chapter; images in `chapters/img/NN-name/`
- `assets/css/slides.css`, `assets/js/slides.js`: shared look and behaviour (slide list, Present mode, image zoom, activity hook)
- `activities/`: interactive extensions, added later (see its README)
- `tools/`: the scripts that converted the original PowerPoint decks

## Using the pages

Scroll to read, or press **Present** (or the `P` key) to step through one slide at a time with the arrow keys. `Esc` leaves Present mode. Click any image to enlarge it. Each slide has its own link (`…/03-syntax.html#s15`).

## Publishing

Settings → Pages → Deploy from branch → `main` / root. The site then appears at `https://yabemiami.github.io/LIN201/`.

## Rebuilding from PowerPoint

Needs Python with `python-pptx` and `Pillow`, LibreOffice, and `pdftoppm`.
Render each deck to PDF (`soffice --headless --convert-to pdf`), then run `tools/make.sh <decks_dir> <pdf_dir> .`.
Rebuilding overwrites `chapters/`, so make hand edits only after the final conversion.

## Textbook drop-downs

`textbook/NN-name.js` holds textbook notes for a chapter's slides (page numbers as PXX). Each note turns a bullet on a slide into a clickable question that opens its notes, with its own link, e.g. `chapters/01-intro.html#s01-q1`. See `assets/js/textbook.js` for the format.
