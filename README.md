# Contrast Palette

Compare a foreground and background color in the browser. Change either color to see a live text sample, contrast ratio, and four WCAG 2.2 text checks.

## Run locally

No build step is required. Serve the files over HTTP so the browser can load the JavaScript module.

    python3 -m http.server 8000 --bind 127.0.0.1

Open http://127.0.0.1:8000 and choose two colors. Swap colors to compare the inverse pairing. The ratio is symmetric, and the preview shows how the text looks after switching roles.

## How the check works

Each sRGB color is converted into relative luminance. The ratio is the luminance of the lighter color plus 0.05 divided by that of the darker color plus 0.05. The pass conditions use the unrounded ratio.

| Check | Minimum ratio |
| --- | --- |
| AA normal text | 4.5:1 |
| AA large text | 3:1 |
| AAA normal text | 7:1 |
| AAA large text | 4.5:1 |

The calculation applies to opaque sRGB colors. For text over a gradient, image, or translucent surface, measure the actual background colors beneath the text. A passing pair covers text contrast for that pair rather than overall page accessibility.

## Quick checks

- Black on white gives 21:1 and passes every row.
- Identical colors give 1:1 and fail every row.
- Swapping the colors keeps the ratio and reverses the preview.

[WCAG 2.2 text contrast criteria](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [Relative luminance guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
