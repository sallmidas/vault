# Swappable brand images

Drop a new file over the old one (same name) and every page picks it up.

| File | Where it shows | Ideal size |
| --- | --- | --- |
| `assets/logo.webp` | The VS badge: nav (every page) and footer. Also favicon-32.png / apple-touch-icon.png / icon-192.png were cut from it. | Square, transparent WebP or PNG, 512 x 512. If you use a PNG, change the `logo.webp` references in `assets/vault-app.js`. |
| `assets/hero-bg.webp` | Homepage hero background. | 2400 x 1350 (16:9), WebP. Keep the vault on the right 55% and calm, dark space on the left 40% for the text. |
| `assets/favicon-32.png` | Browser tab icon (32 x 32), made from the VS badge. | 32 x 32 PNG. |
| `assets/apple-touch-icon.png` | Home-screen icon on iPhone. | 180 x 180 PNG. |
