# Fluxion GitHub Pages UI

A static, mobile-friendly browser interface for the AZT Luau obfuscator engine supplied with this project.

## Deploy to GitHub Pages
1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root (not the containing folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Features
- Paste Lua/Luau source or upload `.lua` / `.luau` files.
- 40 MiB client-side upload limit.
- Obfuscate in the browser using the included AZT engine.
- Copy output or download as `.obfuscated.lua`.
- No source code is sent to a backend by this page.

## Notes
- The hash functions are loaded from cdnjs (`js-sha256` and `js-sha512`), so the first load requires an internet connection.
- The engine is based on the supplied AZT_OBFUSCATOR source. Its original MIT license and attribution are in `engine/LICENSE` and `engine/README.md`.
- A static GitHub Pages site cannot keep source code secret from visitors. Anyone can inspect client-side code. Do not treat client-side obfuscation as a substitute for server-side security.
- The 40 MiB limit is a browser UI limit, not a guarantee that every 40 MiB script can be parsed successfully. Very large or unsupported Luau syntax may fail or use substantial device memory.
