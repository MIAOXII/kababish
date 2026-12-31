<div align="center">

<img src="assets/images/og-image.png" alt="Kababish" width="100%" />

# 🔥 Kababish

### A modern food ordering website for a grill & fast-food brand

[![Live Demo](https://img.shields.io/badge/Live%20Demo-kababishfood.vercel.app-ed0015?style=for-the-badge&logo=vercel&logoColor=white)](https://kababishfood.vercel.app)
[![Portfolio](https://img.shields.io/badge/Developer-miaoxii-17191f?style=for-the-badge&logo=githubpages&logoColor=white)](https://miaoxii.vercel.app)
[![License](https://img.shields.io/badge/License-MIT-2ea85d?style=for-the-badge)](LICENSE)

![Geolocation API](https://img.shields.io/badge/Geolocation%20API-Browser-4285F4?style=flat-square&logo=googlemaps&logoColor=white)
![OpenStreetMap](https://img.shields.io/badge/Reverse%20Geocoding-OpenStreetMap-7EBC6F?style=flat-square&logo=openstreetmap&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![No Framework](https://img.shields.io/badge/Framework-None-ed0015?style=flat-square)
![Frontend Only](https://img.shields.io/badge/Scope-Frontend%20Demo-6d727c?style=flat-square)

</div>

---

## 📖 Overview

Kababish lets customers browse **50 menu items** across BBQ, biryani, burgers, pizza and more, customise each dish, and complete an order in a few clear steps: from choosing a location to receiving a digital receipt.

The site is built around one goal: a **clear, predictable path from location to checkout**.

> 🔐 **Location:** Current location needs the user's permission in the browser and an internet connection for the address lookup.

> ⚠️ **Demo notice:** This is a frontend-only project. Payments, orders and complaints are simulated. No real transactions are processed.

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 📍 Ordering & Location
- Delivery or pickup selection
- **📡 Use Current Location**: detects the user's position with the browser Geolocation API, finds their city and area through reverse geocoding, and pre-fills the form
- **5 cities**: Karachi, Lahore, Islamabad, Rawalpindi, Hyderabad
- Area and branch selection with addresses
- Manual selection always works if location is denied or the city is not supported

### 🍽️ Menu & Discovery
- **50 menu items** with prices, tags and photos
- **14 categories** (BBQ, Biryani, Burgers, Pizza, Desserts and more)
- Live search with animated placeholder
- Featured offers carousel

### 🛠️ Customisation
- Size and add-on options per dish type
- Special instructions per item
- Live price updates

</td>
<td width="50%" valign="top">

### 🛒 Cart & Checkout
- Smart line grouping (same choices stack)
- Slide-out cart drawer and floating cart bar
- Remove confirmation and toast alerts
- Payment: **Cash on Delivery**, **Easypaisa**, **JazzCash**, **Card*** *(demo)*

### 🧾 Receipt
- Unique order ID (`KB-xxxxxxx`)
- Itemised bill with 5% tax and delivery fee
- Estimated time: **35–45 mins**

### 🎨 Experience & Design
- 🌗 Red and Dark themes (saved in browser)
- 📱 Fully responsive layout
- 🔗 Share via WhatsApp, Facebook, X or copy link
- 💬 Complaints & feedback form
- 🏠 Installable via web app manifest

</td>
</tr>
</table>

### 🔍 SEO & Social Preview
![SEO](https://img.shields.io/badge/SEO-Optimised-2ea85d?style=flat-square)
![Open Graph](https://img.shields.io/badge/Open%20Graph-Ready-1572B6?style=flat-square)
![Twitter Card](https://img.shields.io/badge/Twitter%20Card-Ready-1DA1F2?style=flat-square)
![JSON-LD](https://img.shields.io/badge/JSON--LD-Structured%20Data-F7DF1E?style=flat-square&logoColor=black)

Meta tags, canonical URL, `robots.txt`, `sitemap.xml`, custom 404 page, and rich link previews on WhatsApp, Facebook and X.

---

## 🧰 Tech Stack

| | Technology | Purpose |
|:---:|:---|:---|
| 🧱 | **HTML5** | Semantic structure, ARIA labels |
| 🎨 | **CSS3** | Section-based styles, CSS variables for theming |
| ⚡ | **Vanilla JavaScript** | ES Modules, no framework |
| 📍 | **Geolocation API** | Detects the user's current position (with permission) |
| 🗺️ | **OpenStreetMap Nominatim** | Reverse geocoding: converts coordinates into city and area |
| 🔤 | **Google Fonts** | Oswald and DM Sans |
| 🖼️ | **SVG Sprite** | Icons and food illustrations |
| ☁️ | **Vercel** | Hosting and deployment |

---

## 📂 Project Structure

```
kababish/
├── 📄 index.html            # Main application
├── 📄 case-study.html       # Project case study
├── 📄 404.html              # Custom 404 page
├── 🎨 css/                  # One stylesheet per section
├── ⚡ js/
│   ├── main.js              # Entry point
│   ├── core/                # DOM helpers, state, utils, sprite loader
│   ├── data/
│   │   ├── products.js      # Menu index
│   │   ├── items/           # One file per menu item (50)
│   │   ├── options.js       # Size and add-on options
│   │   └── locations.js     # Cities, areas, branches
│   ├── features/            # One module per feature
│   └── ui/toast.js          # Notifications
├── 🖼️ assets/
│   ├── svg/                 # Icons and illustrations
│   └── images/              # Social preview image
├── 🛠️ tools/                # Helper script for item photos
└── ⚙️ robots.txt, sitemap.xml, site.webmanifest, vercel.json
```

---

## 🚀 Getting Started

ES Modules need a local server, so opening `index.html` directly will not work.

```bash
cd kababish
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

---

## 🛠️ Customisation

<details>
<summary><b>✏️ Update a menu item</b></summary>

<br>

Edit the matching file in `js/data/items/`:

```js
export default {
  id: 39,
  name: 'Chicken Malai Boti',
  desc: 'Creamy charcoal-grilled boneless chicken skewers served with chutney.',
  price: 890,
  cat: 'BBQ',          // must match a category in index.html
  tag: 'SIGNATURE',    // optional badge
  img: 'https://...',  // photo URL
};
```

</details>

<details>
<summary><b>➕ Add a menu item</b></summary>

<br>

1. Create a new file in `js/data/items/` with a unique `id`.
2. Import it in `js/data/products.js` and add it to the list.

</details>

<details>
<summary><b>🏷️ Add a category</b></summary>

<br>

1. Add a button to `#categories` in `index.html`.
2. Define its size and add-on options in `js/data/options.js`.

</details>

<details>
<summary><b>📍 Update locations</b></summary>

<br>

Edit cities, areas and branches in `js/data/locations.js`.

Current location matches the detected city against this list. A city must exist in `locations.js` to be selected automatically.

</details>

<details>
<summary><b>🖼️ Download item photos locally (optional)</b></summary>

<br>

Photos load from Unsplash by default. To save them locally:

```bash
python tools/download-images.py
```

</details>

<details>
<summary><b>📣 Change the social preview</b></summary>

<br>

Replace `assets/images/og-image.png` with a **1200 × 630 px** image.

</details>

---

## ☁️ Deployment

The site is static, so it deploys to Vercel with no build step.

1. Push the project to GitHub, or run `npx vercel`.
2. Import the project in Vercel with **Framework Preset: Other**, leaving build and output directories empty.
3. Make sure every domain reference (canonical, `og:url`, `og:image`, JSON-LD, `sitemap.xml`) matches the live address.
4. Submit `sitemap.xml` in **Google Search Console**.

---

## ⚠️ Limitations

This is a front-end demonstration. A production version would need:

- 🗄️ A backend for orders and data persistence
- 📡 Location lookup relies on a public OpenStreetMap service, which should be replaced with a dedicated geocoding provider at scale
- 💳 A licensed payment gateway
- 🔎 Server-rendered item pages for better search indexing

---

## 👨‍💻 About the Developer

**miaoxii** builds interactive websites, quiz apps, games and data-driven apps.

[![Portfolio](https://img.shields.io/badge/Portfolio-miaoxii.vercel.app-17191f?style=flat-square&logo=googlechrome&logoColor=white)](https://miaoxii.vercel.app)

---

## 📜 License

Released under the [MIT License](LICENSE).

<div align="center">

Made with 🔥 by [miaoxii](https://miaoxii.vercel.app)

</div>
