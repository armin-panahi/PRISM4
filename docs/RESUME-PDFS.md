# Generated member resumes

The four files in `public/resumes` are generated artifacts. Do not edit their contents manually.

## Data and ownership

The generator reads `members.ts`, `projects.ts` and `articles.ts` from shared data in production mode. Projects belong to every member listed in `memberIds`; articles belong to their `authorId`. Development-only preview articles are excluded. Existing member education, experience, skills and contact links are retained in a shared Persian template.

No records are copied from other branches. Merge new content into the working branch before generating resumes. Missing projects or articles produce an explicit empty-state sentence. Article summaries are included, not full article bodies. Project live and repository links are clickable. No production domain is assumed for internal article links.

## Generate locally

Use Node 24 and install dependencies with `npm ci`. Install a browser once:

```sh
npx playwright install chromium
```

If the download is unavailable and Google Chrome is installed, the generator automatically uses Chrome when bundled Chromium is absent. `RESUME_BROWSER_CHANNEL` can explicitly select `chrome` or `msedge`.

```sh
npm run resumes:generate
```

Review and commit the regenerated PDFs with the associated data changes. The generator preserves existing download paths and embeds the local Vazirmatn font and portraits. It closes the browser and Vite loader after generation, without starting a preview server.

## Automatic production updates

`npm run build` regenerates the resumes before Vite copies public assets into `dist`. Therefore a deployment built from updated shared data contains updated PDFs. Changes made only on another branch or after the last build cannot appear automatically in an already deployed static file.

CI installs Chromium and its Linux dependencies before running checks. Other build hosts must also install Chromium and any required system libraries, or provide a supported Chrome installation. Browser installation is required; the build intentionally fails rather than silently publishing stale resumes.

For deployment build configuration on a compatible Linux host:

```sh
npx playwright install --with-deps chromium
npm run build
```

The editable template and print styles are in `scripts/resume-template.mjs` and `scripts/resume.css`. Check multi-page output after adding long biographies or many records. PDF metadata can change between builds even when the visible content is unchanged.
