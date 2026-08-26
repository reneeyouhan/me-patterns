# The Quiet Patterns

A lightweight, editable personal digital-garden site for Renee Feng.

## Open it locally

Double-click `index.html` in Finder. It opens directly in your browser—no Node.js or installation is needed for viewing the site and using the Writing Studio.

`npm run start` is optional and only useful if you later decide to use a developer preview server.

## Edit it yourself

The website is intentionally built from simple HTML. You can edit all text in `index.html` and change images by replacing each `src="..."` link with an image URL or a path such as `/images/paris.jpg` (put the image inside a new `public/images/` folder).

Open the **Writing studio** link in the top navigation to add new notes, full reflections, and an optional cover image without touching code. New notes appear in the Journal immediately.

The built-in studio saves privately in the browser you use to write. It is ideal for trying out the site locally; clearing that browser’s site data will remove those draft notes.

## A more convenient publishing workflow

For permanent, cross-device “write and upload in a browser” publishing, deploy this repository to Netlify and add Decap CMS (or use a hosted CMS such as Sanity). That requires connecting your GitHub account once; it will give you an `/admin` writing screen with an image uploader. The visual design here is independent of that choice and can be connected to a CMS later.
