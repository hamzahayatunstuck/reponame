/**
 * Assignment 2 — ES6 Utility Toolkit (Solution)
 * Run: node assignment2.js
 *
 * This file demonstrates: classes, default parameters, destructuring,
 * spread/rest, arrow functions, reduce, Promises, .then/.catch,
 * async/await, and template literals.
 */

/**
 * CartItem — ES6 class (syntactic sugar over constructor + prototype).
 *
 * qty = 1 is a DEFAULT PARAMETER: if the caller omits qty, it becomes 1.
 */
class CartItem {
  constructor(name, price, qty = 1) {
    this.name = name;
    this.price = price;
    this.qty = qty;
  }

  // Arrow function as a class field — `this` always points to the instance.
  getTotal = () => this.price * this.qty;
}

/**
 * buildCart — REST parameter (...items).
 *
 * Each argument is one product tuple: [name, price, qty].
 * Rest gathers all arguments into the `items` array.
 */
const buildCart = (...items) => {
  
return  items.map(([name, price, qty]) => new CartItem(name, price, qty));

}

/**
 * applyDiscount — DESTRUCTURING with defaults in the parameter list.
 *
 * { percent = 10, code = "SAVE10" } = {} means:
 *   - if options is undefined, use {}
 *   - if percent or code is missing, use the defaults
 *
 * [...cart] uses SPREAD to copy the array so the original cart is not mutated.
 */
const applyDiscount = (cart, { percent = 10, code = "SAVE10" } = {}) => {
  const multiplier = 1 - percent / 100;

  return [...cart].map((item) => {
    const discountedPrice = item.price * multiplier;
    return new CartItem(item.name, discountedPrice, item.qty);
  });
};

/**
 * calculateTotal — reduce walks the array and accumulates one final value.
 * Arrow function (sum, item) => ... is the callback passed to reduce.
 */
const calculateTotal = (cart) =>
  cart.reduce((sum, item) => sum + item.getTotal(), 0);

/**
 * processCheckout — returns a Promise that simulates payment processing.
 *
 * resolve(value)  → success path (used by .then / await)
 * reject(reason)  → failure path (used by .catch / try/catch)
 */
const processCheckout = (total) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (total > 0) {
        resolve({ total, status: "paid" });
      } else {
        reject("Cart is empty");
      }
    }, 1500);
  });

/**
 * checkout — async arrow function.
 *
 * await waits for processCheckout to finish before moving on.
 * try/catch catches rejected Promises (same role as .catch).
 */
const checkout = async (cart) => {
  try {
    const total = calculateTotal(cart);
    const receipt = await processCheckout(total);

    // Template literal builds the receipt message.
    console.log(
      `Payment of Rs ${receipt.total} successful! Status: ${receipt.status}`
    );
  } catch (error) {
    console.error("Checkout failed:", error);
  }
};

/**
 * demoThenCatch — alternative Promise style using .then() / .catch().
 */
const demoThenCatch = (cart) => {
  const total = calculateTotal(cart);

  processCheckout(total)
    .then((receipt) => {
      console.log(`[.then] Receipt: Rs ${receipt.total} — ${receipt.status}`);
      return receipt;
    })
    .catch((error) => {
      console.error("[.catch]", error);
    });
};

const main = async () => {
  console.log("=== Assignment 2: ES6 Utility Toolkit ===\n");

  // buildCart with rest args — each inner array is [name, price, qty].
  const cart = buildCart(
    ["Pen", 50, 2],
    ["Notebook", 120, 1],
    ["Eraser", 15, 3]
  );

  console.log("--- Cart items ---", cart);
  for (const item of cart) {
    console.log(`${item.name}: Rs ${item.price} x ${item.qty} = Rs ${item.getTotal()}`);
  }

  // applyDiscount returns a NEW array; original `cart` stays unchanged.
  const discountedCart = applyDiscount(cart, { percent: 15, code: "STUDENT15" });

  console.log("\n--- After 15% discount ---");
  console.log(`Original total:  Rs ${calculateTotal(cart)}`);
  console.log(`Discounted total: Rs ${calculateTotal(discountedCart)}`);

  console.log("\n--- Part A: .then() / .catch() on processCheckout ---");
  demoThenCatch(discountedCart);

  // Wait for the .then chain above to finish before Part B.
  await new Promise((resolve) => setTimeout(resolve, 1600));

  console.log("\n--- Part B: async / await checkout ---");
  await checkout(discountedCart);

  // Bonus: show reject path with an empty cart.
  console.log("\n--- Bonus: empty cart rejection ---");
  const emptyCart = buildCart();
  await checkout(emptyCart);

  console.log("\nDone.");
};

main();
