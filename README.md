# MIGHTOFF Mini Ecommerce Store

A polished, responsive storefront built with plain HTML, CSS, and JavaScript. MIGHTOFF presents a curated selection of home, accessory, and paper-goods products with category filtering, search, a shopping bag, and a checkout preview.

The storefront includes 49 sample products across home, fashion, footwear, jewelry, art, accessories, and paper goods.

## Features

- Responsive layout for desktop, tablet, and mobile
- Product search with `/` keyboard shortcut
- Live product suggestions in the search bar
- Search loading animation and results update when Enter is pressed
- Search matches names, descriptions, categories, and product tags across the catalog
- Marketplace-style header, category rail, sorting, ratings, discounts, and wishlist controls
- Product detail pages with a loading state, product information, and cart/wishlist actions
- Search updates results only after Enter or selecting a suggestion
- Matching products and search suggestions are sorted alphabetically by product name
- Category filters
- Expanded categories for mugs, shirts, pants, clothing, and shoes
- Added jewelry, paintings, home decor, bags, and more accessories
- Collection uses a 9-product preview with a load-more button
- Shopping bag persists in browser storage
- Wishlist and placed demo orders are saved in browser storage and viewable from the header
- Demo account sign-in and registration accept an email address or mobile number
- Checkout calculates shipping and estimated tax
- Checkout includes a realistic delivery details form
- Add-to-bag and quantity controls
- Remove items from the shopping bag
- Live subtotal and cart item count
- Free-shipping threshold at `$75`
- Accessible checkout preview modal
- Toast notifications
- Image fallbacks for unavailable product photos
- Keyboard support for closing the modal with `Escape`

## Project Structure

```text
mini-ecommerce/
├── index.html    # Page structure and storefront markup
├── style.css     # Complete visual design and responsive styles
├── script.js     # Product data and storefront interactions
└── README.md     # Project documentation
```

## Getting Started

No build tools or dependencies are required.

### Option 1: Open directly

Open `index.html` in a modern web browser.

### Option 2: Serve locally

From the project directory, run:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Usage

1. Browse products on the main collection section.
2. Search by product name, description, or category.
3. Filter products with the category buttons.
4. Use **Add to bag** to add an item.
5. Adjust quantities or remove items from **Your bag**.
6. Select **Preview checkout** to review the demo order.

This is a front-end portfolio demo. Checkout does not process payments or place real orders.
Account registration is also a front-end demo: it does not verify identities, send OTPs, or store passwords. Profile details are saved only in the current browser.

## Customization

- Edit the product array in `script.js` to change product details, prices, tags, and images.
- Update colors and typography in `style.css`.
- Change page content and sections in `index.html`.
- Adjust the free-shipping threshold in `script.js` and `index.html` copy where needed.

## External Resources

The page uses Google Fonts and Pexels-hosted images. An internet connection is required for these external assets.
