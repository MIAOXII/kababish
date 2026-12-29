# Kababish

Food ordering website demo (BBQ, biryani, burgers, pizza) by [miaoxii](https://miaoxii.vercel.app).

Live: https://kababish.vercel.app (deploy ke baad)

## Local chalana
`python -m http.server` phir http://localhost:8000 kholo. File ko double-click karne se modules nahi chalte.

## Folders
| Jagah | Kaam |
|---|---|
| `index.html` | Main page |
| `case-study.html` | Case study |
| `css/` | Har section ki alag style file |
| `js/data/items/` | Har menu item ki alag file |
| `js/features/` | Cart, search, checkout waghera |
| `assets/svg/` | Icons aur art |
| `assets/images/` | Social preview image |
| `tools/` | Image download script |

## Item badalna
`js/data/items/` mein item ki file kholo, price, name ya `img` badlo.

## Photos local karna (optional)
Abhi item photos Unsplash links se aati hain. Internet ke saath chalao:
`python tools/download-images.py`
Har photo `assets/images/items/<item-name>.jpg` mein save ho jayegi.

## Vercel deploy
1. Folder GitHub pe push karo (ya `npx vercel`).
2. Vercel mein import karo, Framework: **Other**, build command khali.
3. Project name `kababish` rakho (agar available ho).
4. Google Search Console mein `sitemap.xml` submit karo.

## Note
Payment, order aur complaint sirf demo hain.
