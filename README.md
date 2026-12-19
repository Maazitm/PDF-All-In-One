# PDF All in One

A static study-resource library for BCA and MCA students. The site is built with HTML, CSS, and vanilla JavaScript; it has no build step or runtime dependencies.

## Folder structure

```text
index.html                 Home page
pages/                     Course notes, past papers, syllabus, and site pages
assets/css/style.css       Shared publication-style design
assets/js/main.js          Shared navigation/footer loader and page interactions
assets/images/             Logo, PDF illustration, and team portraits
partials/                  Shared navigation and footer HTML
.github/workflows/         GitHub Pages deployment workflow
sitemap.xml
robots.txt
```

The shared header and footer are loaded from `partials/` by `assets/js/main.js`. Serve the site over HTTP so browsers allow those partials to be fetched; opening `index.html` directly as a `file://` URL will not load them.

## Run locally

From the repository root, start a static server with `npx`:

```text
npx serve .
```

Open the local URL printed by the command. VS Code Live Server or Python's built-in `http.server` works too.

## Deployment

`.github/workflows/deploy.yml` publishes the repository root to GitHub Pages when a commit is pushed to `main` or the workflow is run manually. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source. The workflow requires Pages deployment permission to be enabled by a repository administrator.

## Visitor counter

The shared footer uses the `hits.sh` SVG badge API to display a small visitor-count chip. It avoids third-party JavaScript, cookies, account setup, and ad scripts. The count represents badge requests (and can include repeat visits, previews, or automated requests), not unique people.
