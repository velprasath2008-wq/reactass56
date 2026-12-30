# FreshBasket review guide

## Project objective

FreshBasket is a responsive grocery shop demonstration made with React and Vite. Shoppers can browse and filter 21 sample products, add items to a shared cart, check delivery totals, and create sample cash-on-delivery orders. The management pages demonstrate product CRUD and order status updates through Axios and JSON Server. Login and signup are demonstration forms only; credentials are never saved.

## Files and what they do

- `index.html` provides the page title, viewport settings and React root element.
- `src/main.jsx` starts React and imports the shared CSS.
- `src/App.jsx` contains the page components and route definitions.
- `src/App.css` contains the FreshBasket layout, page styles, tables, dialogs and mobile breakpoints.
- `src/index.css` contains the small set of global styles and accessible focus outlines.
- `src/data.js` contains the API address, sample product list, categories and rupee formatting function.
- `src/context/CartContext.jsx` shares cart items and cart actions with all pages.
- `src/components/Common.jsx` contains the navigation, footer, product card, success popup and product form.
- `db.json` is the JSON Server database. The existing `users` collection is kept, and `products` and `orders` are added.
- `package.json` lists React, Axios, React Router DOM and Vite commands.

## Components and important values

- `Navbar` shows the main links and the current cart item count.
- `Footer` displays contact and brand information.
- `ProductCard` shows an image, category, name, unit, price and an Add button.
- `ProductForm` collects and validates product fields for create and update.
- `SuccessPopup` displays a message and an OK button after successful actions.
- `Login` and `Signup` validate demo input without saving passwords.
- `Home` displays categories, featured products, offer and about sections.
- `Products` filters the loaded list by product name and category.
- `ProductDetails` finds one item from the route ID and controls a quantity.
- `Cart` displays chosen items and the checkout totals.
- `Checkout` validates a delivery form and posts an order.
- `ProductManagement` creates, edits, filters and deletes product records.
- `Orders` lists orders and changes each order status.

In `App.jsx`, `products` is the list received from the server; `error` is a server message; and `popup` is the current success message. `search`, `category`, `form`, and `quantity` hold values entered on their respective pages. `loadProducts` sends a GET request. `saveProduct` chooses POST or PUT. `deleteProduct` asks for confirmation, then sends DELETE. `updateStatus` sends PUT with the updated order. `placeOrder` validates the checkout details, creates an order object, and sends POST.

## React concepts used

- **State:** `useState` stores editable values such as forms, products, messages and quantities. A state update asks React to display the new values.
- **Effect:** `useEffect` loads products or orders when the page first appears.
- **Props:** Parent components pass product data and event functions to reusable components. For example, `ProductCard` receives `product` and `onAdd`.
- **Context API:** `CartProvider` makes cart items, counts, totals and cart functions available without passing them through every page. `useCart` reads that shared value.
- **Routes:** `BrowserRouter` maps URL paths to page components. `Link` navigates without a full page refresh.
- **Dynamic route:** `/products/:id` includes an item ID. `useParams()` reads it, and `find()` selects the matching product.
- **Lists:** `map()` renders product cards and table rows. Each rendered item has a stable `key`.
- **Filtering:** `filter()` keeps products matching the search text and selected category.

## Axios and JSON Server

The app uses `http://localhost:5000` as its API address. The JSON Server collections are `/products` and `/orders`.

- GET retrieves products and orders.
- POST creates a product or order.
- PUT updates a product or order.
- DELETE removes a product.

Requests use `.then()` for successful responses and `.catch()` for connection or request errors. Start the app and database in separate terminals from the `reactass56` folder:

```bash
npm run dev
npx json-server db.json --port 5000
```

Use the local URL printed by Vite, normally `http://localhost:5173`. JSON Server must be running for products, orders and management features to load. The database already includes 21 sample products; the `users` collection from the starter database is preserved.

## Shopping cart and delivery calculation

`addToCart` adds the chosen product or increases its quantity. It caps the quantity at available stock. `changeQuantity` also caps increases at the item's stock and keeps the minimum at one. `removeFromCart` removes one item, and `clearCart` empties the basket after an order is saved.

The cart context loops through the items. For each item it adds `price × quantity` to the subtotal and quantity to the item count. Delivery is ₹40 when the subtotal is from ₹1 to ₹499. Delivery is free for a subtotal of ₹500 or more, and is ₹0 for an empty cart. Grand total is subtotal plus delivery.

## Search, filtering and orders

The product page compares the lower-case product name with the lower-case search text, then checks the category if one is selected. The management page applies the same two checks. If the filtered list is empty, the page says “No products found.”

Checkout first checks that the basket has items, the mobile number contains 10 digits and the pincode contains 6 digits. It then makes an order with a customer name, delivery address, product names and quantities, totals, date and `Placed` status. After the POST succeeds, the cart is cleared and the success popup appears. The order page changes status to Placed, Processing, Delivered or Cancelled with a PUT request.

## 25 review questions with simple answers

1. **What is FreshBasket?** A React grocery shopping demo with product and order management.
2. **What does Vite do?** It runs the development server and builds the front-end files.
3. **What is JSX?** JavaScript syntax that lets React components describe page elements.
4. **What is a component?** A reusable function that returns part of the interface.
5. **Why use `ProductCard`?** The same product layout can be reused on different pages.
6. **What is a prop?** A value or function a parent passes to a child component.
7. **What is state?** A value React tracks and uses to update the screen.
8. **Why does the app use `useState`?** It stores values that change, such as form input and cart data.
9. **What does `useEffect` do here?** It loads products or orders when their page component starts.
10. **Why use Context API for the cart?** Multiple pages need the same cart values and functions.
11. **What does `useCart` return?** The current cart and its shared actions and totals.
12. **What is React Router used for?** It connects page URLs to React page components.
13. **What is a dynamic route?** A route with a variable part, such as `/products/:id`.
14. **How does the detail page get its product?** It reads `id` with `useParams` and uses `find()`.
15. **What is Axios?** A library used here to send HTTP requests to JSON Server.
16. **What is JSON Server?** A small mock API that reads and writes records in `db.json`.
17. **What does GET do?** It retrieves records.
18. **What does POST do?** It creates a record.
19. **What does PUT do?** It replaces a record with updated data.
20. **What does DELETE do?** It removes a record.
21. **How does product search work?** `filter()` keeps product names containing the entered text.
22. **How is subtotal calculated?** Add each product price multiplied by its selected quantity.
23. **When is delivery free?** When subtotal is ₹500 or above, or the cart is empty.
24. **What happens after placing an order?** The order is posted, the cart is cleared, and a success message appears.
25. **Does login save a password?** No. Login and signup are demonstration forms only.

## Step-by-step demonstration

1. Start Vite and JSON Server in two terminals.
2. Open the Vite URL and enter a demo email and a password of at least four characters.
3. From Home, open Shop, search for “Apple,” and select the Fruits category.
4. Open an item, choose a quantity, add it to the basket, and view the cart.
5. Compare the delivery charge below ₹500 and at or above ₹500.
6. Continue to checkout and enter a sample name, 10-digit mobile number, address, city and 6-digit pincode.
7. Place the sample order, then open Orders and change its status.
8. Open Manage, add a temporary product, edit it, then delete it and confirm.

## Commands

```bash
npm run dev
npm run build
npx json-server db.json --port 5000
```

The project is a classroom demo: it does not authenticate customers or collect payments. The sample product photos use remote Unsplash image URLs and need an internet connection to appear.
