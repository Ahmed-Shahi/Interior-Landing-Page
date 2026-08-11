# Furniro — Interior Landing Page & eCommerce Frontend

A modern, component-based React web application built from the **Furniro** Interior Landing Page & eCommerce UI Kit Figma design.

📌 **Figma Design Link**: [Furniro eCommerce UI Kit](https://www.figma.com/design/EXyk3xjvbmREyrtYqvCbgO/eCommerce-Website-%7C-Web-Page-Design-%7C-UI-KIT-%7C-Interior-Landing-Page--Community-?node-id=117-336&t=VcqtVauIG3UwjY2v-0)

---

## 🛠️ Tech Stack & Features
- **Frontend Core**: React 19, Vite, React Router DOM v7
- **Styling**: Standard Vanilla CSS with custom descriptive learner class names (`top-header-navigation`, `hero-gold-card-overlay`, `product-card-single`, `guarantee-banner-container`, etc.)
- **Icons & Typography**: Inline SVGs, Google Fonts (*Poppins* & *Montserrat*)
- **Responsive Layout**: Full support across Desktop, Tablet, and Mobile screens

---

## 🚀 7 Static Pages Implemented

| # | Page | Route | Features Included |
|---|---|---|---|
| 1 | **Home** | `/` | Hero section, Browse The Range categories, Product Cards grid with hover overlay, Room Inspirations Carousel, #FuniroFurniture collage. |
| 2 | **Shop** | `/shop` | Page Header Banner, Filter Toolbar (view toggle, item counter, sort dropdown), Paginated product grid (1, 2, 3, Next), Feature Guarantees banner. |
| 3 | **Single Product** | `/product` | Breadcrumbs, Thumbnail gallery image switcher, Size (L, XL, XS) & Color pickers, Quantity modifier (`- 1 +`), Specs tabs (Description, Additional Info, Reviews [5]), Related products grid. |
| 4 | **Product Comparison** | `/compare` | Page Header Banner, Specs comparison matrix table for products across General, Product, Dimensions, and Warranty categories. |
| 5 | **Cart** | `/cart` | Page Header Banner, Cart Table with thumbnail, quantity input, subtotal, trash remove button, Cart Totals summary box, Checkout button. |
| 6 | **Checkout** | `/checkout` | Page Header Banner, Billing details form, Order summary table, Payment method options (Direct Bank Transfer / Cash on Delivery), Order Confirmation modal. |
| 7 | **Contact** | `/contact` | Page Header Banner, Contact details (Address, Phone, Working Hours with gold icons), Message form with submission alert. |

---

## 💻 Getting Started Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation & Execution

```bash
# 1. Clone the repository
git clone https://github.com/Ahmed-Shahi/Interior-Landing-Page.git

# 2. Navigate into the project folder
cd Interior-Landing-Page

# 3. Install dependencies
npm install

# 4. Run dev server
npm run dev
```

Open `http://localhost:5173/` in your browser to view the app!

### Production Build

```bash
# Generate production bundle in dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 📜 License
This project is created for educational and assignment purposes.
