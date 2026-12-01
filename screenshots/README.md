# Screenshots

Captured from the finished local build in Chrome (headless, SwiftShader WebGL) on 1 December 2026.

| Folder | Viewport | Contents |
| --- | --- | --- |
| `desktop/` | 1440 × 900 (plus one 1920 × 1080 hero) | All seven sections, GitHub activity, project modal, contact fallback |
| `mobile/` | 390 × 844 | All seven sections and the scrolled community impact panel |

The live reference was captured at the same desktop scroll stops and compared during development. Those reference captures are not committed here because they contain another person's portrait and personal content.

Production checks: `npm run lint` clean, `npm test` 13/13 passing, `npm run build` successful. No horizontal overflow was detected at 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844 or 360×800.
