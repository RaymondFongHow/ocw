# Open Courseware

ME 3345 is in [me3345](me3345/).

## Site design standard

Use one system sans-serif stack across headings, body text, lesson lists, and player controls. Use size, weight, and spacing to establish hierarchy. Course pages may use a course accent. Keep the OCW landing page grayscale.

## Adding a course

Create a top-level directory named for the course code, such as `me3180/`, with an `index.html` and the finished course assets. The landing page discovers these directories during the GitHub Pages build. To display a full course title, add this optional front matter to the course's `index.html`.

```yaml
---
layout: null
title: ME 3345 Heat Transfer
runtime_seconds: 2827
---
```

Create a course branch from the latest `main` in your own checkout or worktree. Commit the course directory and open a pull request. The landing-page link appears after the course PR merges and Pages finishes deploying.
