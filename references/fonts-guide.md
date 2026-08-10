# Free Commercial Font Guide

All fonts listed here are available on Google Fonts under the SIL Open Font License (OFL), which permits free commercial use including in printed materials, digital products, and brand assets.

## Chinese Fonts

### Serif (宋体 / 衬线)

| Font | Weights | Style | Best For |
|------|---------|-------|----------|
| **Noto Serif SC** (思源宋体) | 200, 300, 400, 500, 600, 700 | Elegant, traditional | Subtitles, body text, formal titles |
| **ZCOOL XiaoWei** (站酷小薇) | 400 | Delicate, literary | Poetic subtitles, decorative text |

URL: `https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;400;500;600&family=ZCOOL+XiaoWei&display=swap`

### Sans-Serif (黑体 / 无衬线)

| Font | Weights | Style | Best For |
|------|---------|-------|----------|
| **Noto Sans SC** (思源黑体) | 100, 300, 400, 500, 700, 900 | Clean, modern, versatile | Body text, dates, company names, UI |
| **ZCOOL QingKe HuangYou** (站酷庆科黄油体) | 400 | Rounded, friendly | Playful titles, casual posters |

URL: `https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&family=ZCOOL+QingKe+HuangYou&display=swap`

### Brush / Calligraphy (毛笔 / 书法)

| Font | Weights | Style | Best For |
|------|---------|-------|----------|
| **Ma Shan Zheng** (马善政毛笔楷书) | 400 | Bold brush calligraphy | Main titles, artistic focal points |
| **Long Cang** (龙藏) | 400 | Flowing cursive brush | Decorative titles, poetry |
| **Liu Jian Mao Cao** (柳建毛草) | 400 | Wild grass script | Artistic accents, large display |
| **Zhi Mang Xing** (智芒星) | 400 | Semi-cursive, elegant | Titles with literary feel |

URL: `https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Long+Cang&family=Liu+Jian+Mao+Cao&family=Zhi+Mang+Xing&display=swap`

## English Fonts

### Serif (衬线)

| Font | Weights | Style | Best For |
|------|---------|-------|----------|
| **Cormorant Garamond** | 300, 400, 500, 600 + italics | Refined, elegant | Decorative text, subtitles, editorial |
| **Playfair Display** | 400, 500, 600, 700, 800, 900 + italics | High-contrast, fashionable | Display titles, magazine-style headers |
| **EB Garamond** | 400, 500, 600, 700, 800 + italics | Classic, readable | Body text, long-form English |

URL: `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Playfair+Display:wght@400;500;600;700;800;900&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap`

### Sans-Serif (无衬线)

| Font | Weights | Style | Best For |
|------|---------|-------|----------|
| **Montserrat** | 100–900 + italics | Geometric, modern | UI text, labels, modern posters |
| **Lato** | 100, 300, 400, 700, 900 + italics | Humanist, warm | Body text, friendly headers |

URL: `https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Lato:wght@300;400;700&display=swap`

### Display / Decorative

| Font | Weights | Style | Best For |
|------|---------|-------|----------|
| **Cinzel** | 400, 500, 600, 700, 800, 900 | Roman inscription, formal | Dates, numerals, ceremonial headers |
| **Italiana** | 400 | Thin, elegant | Fashion/luxury poster accents |
| **Marcellus** | 400 | Trajan-inspired, refined | Luxury brand names, titles |

URL: `https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Italiana&family=Marcellus&display=swap`

## Font Pairing Recommendations

### Traditional Festival (传统节日)
- Title: **Ma Shan Zheng** (brush calligraphy)
- Subtitle: **Noto Serif SC** (elegant serif)
- Info/Brand: **Noto Sans SC** (clean sans)
- English: **Cormorant Garamond** italic
- Numerals: **Cinzel**

### Modern Minimalist (现代极简)
- Title: **Noto Serif SC** weight 600 (with large letter-spacing)
- Subtitle: **Noto Sans SC** weight 300
- English: **Montserrat** or **Playfair Display**
- Numerals: **Cinzel**

### Playful / Social Media (活泼社交)
- Title: **ZCOOL QingKe HuangYou** (rounded)
- Subtitle: **Noto Sans SC** weight 400
- English: **Lato** or **Montserrat**
- Numerals: **Montserrat** weight 600

## Combined Font Loading

To load multiple fonts in a single request:

```html
<link href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@300;400;500;600&family=Noto+Sans+SC:wght@300;400;500&family=Cinzel:wght@400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap" rel="stylesheet">
```

## Notes

- Always use `display=swap` to prevent invisible text during font loading.
- For Chinese fonts, only request the weights actually used — each weight is a large file.
- Google Fonts automatically serves `woff2` format for modern browsers.
- These fonts can be downloaded and self-hosted if offline rendering is needed.
