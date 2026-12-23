# Chalchin · Roblox QA Portfolio

A responsive, static portfolio built with HTML, CSS and JavaScript. No build step or third-party runtime dependencies are required.

## Preview locally

Open `index.html` directly, or serve this folder with a local static web server. Clipboard access requires HTTPS or localhost in most browsers.

## Publish on GitHub Pages

1. Create a repository and copy the **contents** of this folder into its root, including `.nojekyll`.
2. Commit and push the files to your chosen branch.
3. In the repository, open **Settings → Pages** and choose **Deploy from a branch**.
4. Select that branch and `/ (root)`, then save.
5. Open the Pages URL shown in Settings and check navigation, report downloads, and contact links.

All local asset paths are relative, so the site also works under a repository subpath.

## Edit the portfolio

- `index.html` contains page content, navigation, game links, and contact details.
- `styles.css` contains the design tokens, responsive layouts, and motion preferences.
- `script.js` handles the mobile menu, navigation highlighting, report dialogs, and Discord copying.
- `assets/` contains the site mark.
- `reports/` contains downloadable Markdown examples. Keep their content aligned with the examples in `script.js`.

## Content notes

The game selection and profile links come from [Chalchin's existing portfolio](https://chalchin.carrd.co/), with the requested exclusions. The Top Games filter shows the remaining featured entries. QA Central was supplied as an experience reference. No job title, dates, or specific responsibilities were supplied for that connection.

The reports are fictional examples and use Major, Moderate, and Minor severity categories based on player impact. Replace them with approved reports when available. Game icons load from Roblox's CDN and require an internet connection. Unavailable icons use placeholders. If an icon expires, refresh its URL using the Roblox thumbnail service for its place ID.

## Design reference

The visual direction takes inspiration from [Aterrador's portfolio](https://aterrator.github.io/Aterrador.github.io/). The layout and mark are original to this project.
