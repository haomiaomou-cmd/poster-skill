# Poster Skill

Design professional festival posters through a structured pipeline: text hierarchy analysis, free commercial font selection, Pinterest reference search, HTML/CSS poster creation, and high-resolution JPG export.

## Features

- **Text Hierarchy Analysis** — L1-L5 visual hierarchy system for poster copy
- **Free Commercial Fonts** — Google Fonts (SIL OFL) recommendations with pairing guide
- **Pinterest Reference Search** — Automated search and gallery compilation
- **HTML Poster Template** — A4 editorial-style template with moon phase graphics
- **JPG Export** — Puppeteer + Chrome high-resolution image export

## Structure

```
poster-skill/
├── SKILL.md                    # Main skill file with complete workflow
├── scripts/
│   └── html-to-jpg.js          # HTML to JPG conversion script
├── references/
│   └── fonts-guide.md          # Free commercial font catalog
└── assets/
    └── poster-template.html    # A4 poster template (editorial style)
```

## Fonts Used (All Free for Commercial Use)

| Use Case | Font | License |
|----------|------|---------|
| Brush calligraphy title | Ma Shan Zheng | SIL OFL |
| Elegant serif subtitle | Noto Serif SC | SIL OFL |
| Clean sans body | Noto Sans SC | SIL OFL |
| Roman numerals / dates | Cinzel | SIL OFL |
| English decorative | Cormorant Garamond | SIL OFL |

## Usage

1. Analyze text hierarchy (L1-L5)
2. Select fonts from the guide
3. Search Pinterest for design references
4. Build HTML poster using the template
5. Export to JPG:

```bash
NODE_PATH="C:/Users/aasus/.workbuddy/binaries/node/workspace/node_modules" \
  node scripts/html-to-jpg.js poster.html output.jpg 3 595 842
```

## License

MIT
