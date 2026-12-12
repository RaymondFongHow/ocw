# Working on Open Courseware

Read [README.md](README.md) before updating a course or site page. It defines the current design, runtime, video, player, and publication standards. Record shared decisions there so future course agents can follow them from the repository.

Work on a course branch in an isolated checkout or worktree. The landing page discovers course directories and reads their `title`, `subject`, and `runtime_seconds` metadata. Use the [ME 3345 player](me3345/index.html) as a working example.

Reuse the shared navigation and player styles. Review related pages when changing the shared design, and fix any inconsistencies you find before publishing.

Use the shared footer on every page. Regenerate a course's video version manifest whenever its published MP4s change, and keep the selected video version in the collapsed Video details control.
