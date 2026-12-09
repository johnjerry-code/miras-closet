# Mira's Closet — Project Scope

## Problem Statement

Traditional methods of selling fashion products through social media platforms and direct messaging can make it difficult for customers to conveniently browse available products, compare prices and keep track of their selections before placing an order.

Customers may have to contact the vendor repeatedly to enquire about available products, prices and other product details. Additionally, manually communicating product selections and calculating order totals can make the ordering process less convenient for both customers and the vendor.

Therefore, there is a need for a centralized online platform where customers can explore Mira's Closet products, manage their selections and conveniently submit their orders without requiring a complicated ordering process.

## Solution

The proposed solution is to develop a responsive e-commerce website for Mira's Closet, built with **React and Vite**, that provides customers with an organized and user-friendly shopping experience.

The website will allow customers to browse products through different categories, search and sort the catalogue, view product details, images, prices and available sizes/colors, add products to a shopping cart, adjust quantities and automatically calculate the total cost of their selections in **Ghanaian Cedi (GH₵)**. Discounted products will display a sale price alongside the original price.

To simplify the ordering process, the website will integrate WhatsApp checkout. When a customer clicks the Place Order button, the site will collect their name, phone number and delivery location, then generate an order summary containing the selected products, sizes/colors, quantities, prices and total amount, and redirect the customer to the vendor's WhatsApp with the message pre-filled.

Product information will be stored in a structured JSON file and loaded by the frontend. This approach provides an affordable and relatively simple online shopping solution without the need to develop or maintain a dedicated backend system. Product pages will be prerendered at build time so that shared product links display rich previews on social media and messaging apps.

## Technical Stack

- **Framework:** React + Vite (single-page application)
- **Routing:** React Router (dedicated product pages and content pages)
- **UI/Styling:** Chakra UI v2 + CSS Modules
  - Dark/light mode handled by Chakra's built-in color mode with browser local storage.
- **Product data:** a single JSON file in the repository
- **Cart & theme persistence:** browser local storage
- **Prerendering:** build-time prerendering of product URLs for rich social link previews
- **Hosting:** to be decided (custom domain optional)

## Product Data & Management

Products are defined in a single structured JSON file loaded by the application. Each product record will include:

- Unique ID, name and category
- Description
- Price and optional sale price (GH₵)
- Multiple images (first image used in catalogue grids)
- Available sizes and colors
- "Featured" and "newly added" flags / date added
*****
Because there is no backend or admin panel, adding, editing or removing products (including price changes and photo swaps) requires editing the JSON file and redeploying the site. This is accepted for the first version; a spreadsheet or headless CMS data source can be introduced later if the vendor needs to self-manage products.

## Main Features

### A. Homepage
- Display the Mira's Closet brand logo.
- Responsive navigation bar.
- Featured fashion categories.
- Featured and newly added products.
- Attractive promotional sections.
- Footer with WhatsApp contact details and placeholder social media links (to be filled in later).

### B. Image Carousel
- Display a collection of fashion images.
- Each slide represents a particular product category.
- Automatic image transitions.
- Previous and next navigation controls.
- Navigation indicators.
- Buttons that direct customers to the corresponding product categories.
- Keyboard-accessible controls (WCAG AA best-effort).

### C. Product Categories
- Display product categories such as dresses, bags, heels and jewelry.
- Desktop users access categories through a sidebar.
- Mobile users access categories through a menu icon that opens a side drawer.
- Allow customers to filter products based on their selected categories.

### D. Product Catalogue
- Display available products with images (lazy-loaded).
- Show product names and prices; sale items show the sale price with the original price struck through.
- Provide short product descriptions.
- Search products by name.
- Sort products by price (low to high / high to low) and by newest.
- Open a quick-view modal or a dedicated product page for full details.
- Allow customers to add products to the shopping cart (selecting size and color).
- Show all products; no stock/availability status is displayed.
- Built initially without pagination; pagination / "load more" added if the catalogue grows large.

### E. Product Detail Page & Quick View
- Each product has its own URL (e.g., `/product/:id`), shareable on social media and messaging apps.
- Multi-image gallery with thumbnails.
- Show name, description, price/sale price, available sizes and colors.
- Select size and color, choose quantity and add to cart.
- A quick-view modal offers the same core details from the catalogue grid.

### F. Shopping Cart
- Add selected products (with chosen size and color) to the cart.
- Remove products from the cart.
- Increase or decrease product quantities.
- Automatically calculate per-line subtotals.
- Calculate the overall order total in GH₵.
- Preserve cart information using browser local storage.
- Handle stale cart items (e.g., products removed or repriced) gracefully.
- Clear the cart automatically 3 minutes after the customer is redirected to WhatsApp.

### G. WhatsApp Order Integration
- Provide a Place Order button.
- Collect customer name, phone number and delivery location before checkout.
- Generate an order summary automatically.
- Include customer details, product names, selected sizes/colors, quantities and prices.
- Calculate and include the total order amount.
- Redirect customers to the vendor's WhatsApp (configured in one place; placeholder until supplied).
- Provide a fallback to WhatsApp Web/desktop when the app is unavailable.
- Allow customers to review and send the generated order message.

### H. Dark and Light Mode
- Provide a toggle switch for light and dark modes.
- Allow customers to switch between the two themes.
- Save the customer's preferred theme using local storage.
- Maintain the website's brand colours across both themes.

### I. Responsive Design
- Support desktop, tablet and mobile devices.
- Adapt navigation and product layouts to different screen sizes.
- Provide a mobile-friendly shopping cart.
- Ensure images and other website elements adjust appropriately.

### J. Content Pages
- About.
- Contact.
- Shipping & Returns.
- Privacy Policy.
- Terms of Service.

### K. Brand Identity
- Create a full brand identity in an elegant/luxury direction: logo, colour palette and typography, consistent across light and dark modes.

## Brand Colour Palette

The brand uses a 60/30/10 colour distribution, applied consistently across light and dark modes:

- **60% — Soft Blush Pink (`#FCE9EC`)** — Main background colour.
- **30% — Deep Burgundy (`#8F1745`)** — Navigation, headings, buttons and important sections.
- **10% — Luxury Gold (`#C6922E`)** — Icons, borders, highlights and decorative details.

## Out of Scope

The following are explicitly excluded from this version:

- User accounts / authentication (guest-only checkout)
- Online payments (payment handled offline via WhatsApp)
- Wishlist / favourites
- Newsletter / email capture
- Admin panel or dashboard
- Order tracking / order history
- Analytics or tracking
- Live inventory / stock management (no availability tracking)
- Vendor self-service product management (products are managed via the JSON file)

## Non-Functional Requirements

- **Accessibility:** WCAG AA best-effort — alt text, keyboard navigation, visible focus states, ARIA for the carousel and mobile drawer, and sufficient contrast in both themes.
- **SEO & sharing:** page titles/descriptions and build-time prerendering of product URLs for rich link previews.
- **Performance:** lazy-loaded images; pagination deferred until the catalogue grows.
- **Browser support:** current evergreen desktop and mobile browsers.

## Assumptions & Open Items

- Vendor WhatsApp number: placeholder in a single configuration file until provided.
- Social media links: placeholders in the footer until provided.
- Hosting provider and custom domain: to be decided.
- Brand assets: colour palette defined (see Brand Colour Palette); logo and fonts to be produced during the project.
- Product photography and final product data: to be supplied by the vendor.
