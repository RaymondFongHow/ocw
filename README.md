# Open Courseware

[Course library](https://ocw.raymondfonghow.com/) · [Example course player](me3345/)

## Site design standard

- **Typography.** Use one system sans-serif stack across headings, body text, lesson lists, and player controls. Make the course title largest. Use the same 1.5 rem size for the active lesson title and the Lectures heading. Use 1 rem for topic headings, lesson rows, chapter names, and player actions. Make topic headings bold. Use 0.875 rem for supporting text, lesson numbers, and runtimes.
- **Color.** Keep the library background, page title, supporting text, and framing grayscale. Use the same subject accent on the category heading, category navigation, and linked course titles. Mechanical Engineering uses burgundy. A course can use its own accent on its player and learning materials. Within the videos, use warm shades for the main visual hierarchy and reserve other colors for a specific instructional meaning.
- **Back to the library.** Put the underlined, grayscale **← OCW Home** link above the course title. Reuse [the shared navigation stylesheet](assets/ocw-navigation.css) and the `ocw-home` link from [the example](me3345/index.html).
- **Course layout.** Reuse [the shared player stylesheet](assets/ocw-player.css) and [course page structure](me3345/index.html). Use the same header, player and lecture list layout, link labels, and chapter table. A course may set `--course-accent` for its own accent.
- **Runtime placement.** Show the full course runtime beside its library entry and in the player header. Show the topic-group total beside each group heading, the lesson runtime beside each video, and the chapter length alongside its start time in the chapter menu. Use tabular numerals and align the right edges of related runtime columns. Display `H:MM:SS` for an hour or more and `M:SS` otherwise.
- **Footer.** Include [the shared footer](_includes/ocw-footer.html) and [footer styles](assets/ocw-footer.css) on every page. It shows course links where relevant, the repository link, and a small numeric page version from the Jekyll build time. On a player page, put the selected video's version only inside the collapsed **Video details** control.

## Adding a course

Create a top-level directory named for the course code, such as `me3180/`, with an `index.html` and the finished course assets. The landing page discovers and groups these directories during the GitHub Pages build. Reuse the existing department or subject label when it fits. Set the title, subject, and runtime in the course page's front matter. Measure the published MP4 durations, sum them, and round the total to the nearest second.

```yaml
---
layout: null
title: ME 3345 Heat Transfer
subject: Mechanical Engineering
runtime_seconds: 2827
---
```

## Lecture and player standard

- **Video lessons.** Break the lecture series into numbered, focused videos. Preserve editable source materials in the course workspace. Use Siri Voice 1 for new narration and credit Hao Fang on coursework materials. Introduce course-specific notation before using it. Prefer diagrams, animations, and worked examples where they clarify the explanation. Label graphical parts and use highlights, boxes, or underlines to direct attention at the relevant moment.
- **Player.** Provide English captions, chapter jumps that seek to the measured cue time, a Play next toggle, and PDF storyboards if available. Use relative paths to the course assets and keep them together in the course directory. Determine chapter lengths from consecutive cue times and the final video endpoint. When displaying times to the second, round the endpoints before subtracting so the displayed chapter lengths add up to the displayed video runtime.
- **Video revisions.** Use the shared [video version scripts](_includes/ocw-video-scripts.html) and [selection helper](assets/ocw-video-version.js) as shown in the ME 3345 player. Generate the course manifest with `python3 scripts/update-video-versions.py me3345` after adding or replacing MP4s, and commit it with the assets. Initial tracked assets start at v1. The version number increments when a file’s bytes change, with a SHA-256 fingerprint to identify the export and fetch the matching version. Run the same command with `--check` during verification.
- **Interactive practice.** For a course using practice, place the collapsed **Practice** panel below the player controls. Use original, lecture-specific conceptual and numerical questions, with answer feedback, optional progressive hints, and a separate worked solution. Leave attempts on the page so switching lessons and returning can resume the question. ME 3345 is the pilot.
- **Practice equations.** Use TeX for mathematical notation and upright units. In the JavaScript question bank, use raw template literals so TeX backslashes stay readable. Delimit short expressions with `\( … \)` and use `\[ … \]` for equations that deserve their own line. Break long derivations into aligned lines and verify them on a phone-width layout. The ME 3345 player serves [KaTeX 0.19.1](assets/katex-0.19.1/LICENSE) with the course assets.
- **Public assets.** Publish original study materials intended for the public course library. Keep raw instructor materials, personal records, and production intermediates in the course workspace. Check [GitHub file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github) and [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) before uploading.

## Publishing and verification

1. Create a course branch from the latest `main` in your own checkout or worktree. Keep the course update in its own directory. Put changes to shared site behavior and standards in a dedicated change so other courses can review and reuse them.
2. Verify playback, captions, chapter jumps, and runtime totals against the rendered assets. Visually check the landing-page card and a representative course page at desktop and narrow widths. Check the home link, runtime column alignment, and title wrapping.
3. Open a pull request. The library entry appears after the PR merges and Pages finishes deploying. Check the live course URL, its library entry, and the live player before reporting the course published.
