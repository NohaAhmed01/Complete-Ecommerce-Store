# Complete E-commerce Store

A responsive, multi-page e-commerce application built with **React** and **Vite**, where users can browse, search and filter products, and manage a shopping cart.

I'm building it incrementally to strengthen my React skills, with a focus on component composition, state management, Hooks, routing and working with APIs.

🔗 **Live Demo:** [Complete E-commerce Store](https://complete-ecommerce-store.vercel.app/)

## Features

### 🏠 Home Page
- Hero section with a call-to-action button
- Featured groceries and furniture
- Highlight of the top-rated product

### 🛍️ Products Page
- Product data from the [DummyJSON Products API](https://dummyjson.com/products)
- Search by title
- Filtering by multiple categories and maximum price
- Pagination (6 products per page)
- Filters and current page stored in the URL
- Add to cart directly from the product grid

### 📦 Product Details
- Dynamic route for each product
- Image gallery, description, price, discount and rating
- Stock, warranty and shipping information
- Customer reviews

### 🛒 Shopping Cart
- Add, remove and update item quantities
- Quantity controls limited by available stock
- Item subtotals and order total
- Item count badge in the navigation bar
- Cart saved in Local Storage, so it survives page refreshes
- Empty cart state

### 🎨 UI and Performance
- Responsive layout with a mobile navigation menu
- Component-scoped styling with CSS Modules
- Lazy-loaded pages
- Loading indicators and automatic scroll-to-top

## Tech Stack

| Technology | Usage |
|---|---|
| React 18 | User interface |
| Vite | Development server and build tool |
| React Router | Routing and URL search parameters |
| Context API | Shared product and cart state |
| CSS Modules | Component-scoped styling |
| Local Storage | Cart persistence |
| DummyJSON API | Product data |

## Getting Started

```bash
git clone https://github.com/NohaAhmed01/Complete-Ecommerce-Store.git
cd Complete-Ecommerce-Store
npm install
npm run dev
```

Then open the local URL shown by Vite.

### Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Roadmap

- [ ] Migrate to TypeScript
- [ ] Add tests with Vitest and React Testing Library
- [ ] Wishlist
- [ ] Checkout form with validation
- [ ] Accessibility improvements