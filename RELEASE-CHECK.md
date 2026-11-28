# Release check · 2026-11-28

Project: Lightfield Dial · 衬光台. Public repository: https://github.com/Murphy404/lightfield-dial.

- The author confirmed exclusive ownership and no contractual restriction on release on 2026-11-27.
- License: MIT, Copyright (c) 2026 Murphy Lyu. Display credit: Murphy Lyu · Sanyu Lab.
- Release scope: this standalone directory only; no Portfolio or GPAS files or Git history are included.
- Runtime: static HTML/CSS/JavaScript and native Canvas 2D. No package installation, build, API, database, external font, image, or runtime library is required. README screenshots were supplied by the author and show the hosted version. Optional test captures use a separate ignored file to preserve the selected screenshots.
- Manual source inspection and a pattern-based secret scan found no credentials or private service endpoints in the release files. This is not a guarantee of exhaustive secret detection. No pre-existing Git history exists in this standalone release directory.
- No third-party runtime code or bundled assets were identified by source inspection; provenance cannot be proved solely from the source. Playwright is an optional maintainer test tool and is not bundled in the app or exports.
- Browser smoke checks passed after renaming: local serving, save/reset, all three modes, background-only downloads, complete MIT notice, editor/export canvas comparison, reduced motion, and no remote HTTP requests. See `smoke.mjs`; it requires an externally installed Playwright module and Chrome, not needed by end users.
- There is no build step. Opening `index.html` or serving the directory runs the app.
- The existing live demo remains at https://tools.sanyulab.com/lightfield/ and uses the earlier name/exporter. Last observed HTTP response: 200 on 2026-11-26. Its source and deployment have not been modified.
- Initial exact-name searches found no obvious same-name tool; this is not trademark clearance.
- The user authorized public repository creation and first push on 2026-11-27. The public repository and write access for Murphy404 were verified on 2026-11-28.
- The editor footer links to the public repository and invites a Star. It uses no remote widget or counter. Background exports contain no GitHub link or promotional interface.

Only publish the reviewed source, LICENSE, README, .gitignore, screenshot, optional smoke check, and this report. Do not include local credentials, browser downloads, or other project directories.
