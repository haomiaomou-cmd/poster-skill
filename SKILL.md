---
name: poster-skill
description: "Design festival posters (Mid-Autumn, Spring Festival, National Day etc.) with proper text hierarchy, free commercial fonts, Pinterest reference search, HTML/CSS poster creation, and JPG export. This skill should be used when the user requests poster design, festival posters, holiday posters, or wants to convert a poster design to image format. Covers the full pipeline: text hierarchy analysis, font recommendation, visual reference search, HTML poster coding, and high-resolution JPG export via Puppeteer and Chrome."
agent_created: true
---

# Poster Skill

## Overview

Design professional festival posters through a structured pipeline: analyze text hierarchy, select free commercial fonts, search Pinterest for design references, build an HTML/CSS poster, and export to high-resolution JPG. Suitable for Chinese festivals (中秋, 春节, 端午, 国庆) and general poster design tasks.

## Workflow

### Step 1: Text Hierarchy Analysis

Before designing, establish the visual hierarchy of all text elements. Assign each piece of copy to a level (L1–L5):

| Level | Role | Typical Size | Font Weight |
|-------|------|-------------|-------------|
| L1 | Main title (主标题) | 48–96pt | 500–600 |
| L2 | Subtitle (副标题) | 24–48pt | 300–400 |
| L3 | Key info (时间/活动) | 18–32pt | 300–500 |
| L4 | Brand name (公司名) | 10–14pt | 300 |
| L5 | Decorative English | 8–12pt | 300 italic |

Guidelines:
- L1 is the visual focal point — largest size, strongest weight, positioned at the golden ratio.
- Each lower level is roughly 50–60% of the previous level's size.
- Weaken brand name (L4) if the user prioritizes festival atmosphere over brand visibility.
- Strengthen date/time (L3) if the poster serves an event promotion purpose.
- Use `show_widget` to visualize the hierarchy as an SVG diagram before proceeding to design.

### Step 2: Font Selection

Recommend fonts from Google Fonts (all SIL OFL, free for commercial use). See `references/fonts-guide.md` for the complete list.

Quick picks by use case:

| Use Case | Font | Google Fonts URL |
|----------|------|-----------------|
| Brush calligraphy title | Ma Shan Zheng | `family=Ma+Shan+Zheng` |
| Elegant serif title | Noto Serif SC | `family=Noto+Serif+SC:wght@300;400;500;600` |
| Clean sans body | Noto Sans SC | `family=Noto+Sans+SC:wght@300;400;500` |
| Roman numeral / date | Cinzel | `family=Cinzel:wght@400;500` |
| English decorative italic | Cormorant Garamond | `family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400` |

Load all fonts in one `<link>` tag:
```html
<link href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@300;400;500;600&family=Noto+Sans+SC:wght@300;400;500&family=Cinzel:wght@400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap" rel="stylesheet">
```

### Step 3: Pinterest Reference Search

Search Pinterest for design references to establish visual direction.

Search URL pattern:
```
https://www.pinterest.com/search/pins/?q={KEYWORDS}
```

Effective search keywords (use both Chinese and English):
- `中秋节海报设计` / `mid-autumn festival poster design`
- `mid-autumn festival poster creative behance`
- `mid-autumn festival poster typography minimal`
- `moon festival poster art direction`

Extract from results:
- Image URL: `https://i.pinimg.com/474x/{path}.jpg` (use 474x for higher quality than 236x)
- Pin URL: `https://www.pinterest.com/pin/{id}/`
- Description text for style analysis

Compile references into an HTML gallery page for the user to review.

### Step 4: HTML Poster Creation

Build the poster as a single HTML file with inline CSS. Key specifications:

**Dimensions:**
- A4 portrait: 595×842px (72dpi screen) or 794×1123px (96dpi)
- A4 landscape: 842×595px
- A3 portrait: 842×1191px
- Use exact pixel dimensions on the container `div` for consistent rendering.

**Design patterns by style:**

1. **Editorial / Moon Phase style** — Magazine-style top/bottom bars, moon phase sequence graphic, vertical side text, structured grid, Cinzel numerals for dates.
2. **Minimalist / Typography style** — Large negative space, text-as-image, Swiss grid, monochrome palette, no illustrations.
3. **Ink wash / Traditional style** — Watercolor gradients, mountain silhouettes, brush calligraphy title, poetry layout.
4. **Flat illustration style** — CSS-drawn lanterns, moons, rabbits, bold color blocks, playful.

**CSS techniques:**
- Moon phases: `<div>` circles with `linear-gradient(90deg, dark 50%, light 50%)` for half phases, `radial-gradient` for full moon glow.
- Lanterns: stacked `div` elements with `border-radius: 50%` and `box-shadow` glow.
- Stars: absolutely positioned 1–2px circles with varying `opacity`.
- Mountain silhouettes: `clip-path: polygon(...)` on colored `div`.
- Letter spacing: use `letter-spacing` on titles (8–12px for Chinese, 2–4px for English).

**Color palette recommendations:**
- Night sky: `#0c1021`, `#0a0e1a`, `#060611`
- Moon gold: `#f0e6c8`, `#d4c498`, `#e8d8b0`
- Lantern red: `#ff6b3d`, `#e8421a`, `#c22e0e`
- Accent purple: `#7F77DD`, `#534AB7`
- Text muted: `rgba(200,180,140,0.2–0.4)` for decorative elements

### Step 5: Export to JPG

Convert the HTML poster to a high-resolution JPG image using Puppeteer + Chrome.

**Prerequisites:**
- Node.js available at `C:\Users\aasus\.workbuddy\binaries\node\versions\22.22.2\node.exe`
- Puppeteer installed at `C:\Users\aasus\.workbuddy\binaries\node\workspace\node_modules\puppeteer`
- Chrome available at `C:\Program Files\Google\Chrome\Application\chrome.exe`

**Execution:**

Run the conversion script `scripts/html-to-jpg.js`:

```bash
NODE_PATH="C:/Users/aasus/.workbuddy/binaries/node/workspace/node_modules" \
  C:/Users/aasus/.workbuddy/binaries/node/versions/22.22.2/node.exe \
  scripts/html-to-jpg.js <html-path> <output-path> [scale-factor]
```

Parameters:
- `html-path`: Absolute path to the HTML file
- `output-path`: Absolute path for the output JPG
- `scale-factor`: Device scale factor (default: 3, use 4 for print quality ~300dpi)

The script:
1. Launches headless Chrome with `--no-sandbox`
2. Sets viewport to the HTML container's pixel dimensions
3. Applies device scale factor for high-DPI rendering
4. Waits for `networkidle0` + `document.fonts.ready` + 2s delay (ensures web fonts load)
5. Captures a JPEG screenshot at 100% quality

**If Puppeteer is not installed:**
```bash
mkdir -p "C:/Users/aasus/.workbuddy/binaries/node/workspace"
cd "C:/Users/aasus/.workbuddy/binaries/node/workspace"
C:/Users/aasus/.workbuddy/binaries/node/versions/22.22.2/npm.cmd install puppeteer
```

**If Chrome is not available**, check for Edge:
- `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`
- Pass as `executablePath` to `puppeteer.launch()`

## Quick Start

For a typical festival poster request:

1. Collect copy from user (title, subtitle, date, company name, any decorative text)
2. Analyze hierarchy → show `show_widget` SVG diagram for confirmation
3. Recommend fonts from `references/fonts-guide.md`
4. Search Pinterest for references → compile HTML gallery
5. User confirms style direction
6. Build HTML poster (use `assets/poster-template.html` as starting point)
7. Export to JPG via `scripts/html-to-jpg.js`
8. Present both HTML and JPG to user

## Resources

### scripts/
- `html-to-jpg.js` — Puppeteer + Chrome script to convert any HTML file to high-resolution JPG. Accepts HTML path, output path, and optional scale factor as command-line arguments.

### references/
- `fonts-guide.md` — Complete catalog of free commercial fonts on Google Fonts, organized by category (Chinese serif, Chinese sans, Chinese brush, English serif, English display, numeral). Includes font URLs, weights, and use-case recommendations.

### assets/
- `poster-template.html` — A complete A4 editorial-style festival poster template with moon phase sequence, magazine bars, brush calligraphy title, and all CSS inline. Adapt by replacing text content and adjusting colors.
