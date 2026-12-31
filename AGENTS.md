# Personal Webpage Design Guidelines

This repository owns the bilingual editorial guide and a self-contained example.
The owner is runchengxie. The English README is the reference. Update the linked
Chinese version and both examples when the guidance changes. Other projects
decide what to adopt and keep their own data, publication rules and checks.

Keep the example fictional, labelled, usable offline and free of dependencies.
Do not include personal files, production datasets, credentials or analytics.
Only the Pages workflow deploys dist from main. Keep the original example offline.
The guide uses Astro and TypeScript. Run npm ci, npm run check, npm run build,
npm test (with Python 3 and unzip installed), then run `git diff --check` and
follow the acceptance checklist in the README. Inspect both languages in
light and dark modes on desktop and mobile. Verify all links and chart values.
