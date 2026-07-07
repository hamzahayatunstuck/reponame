/**
 * JavaScript Promises — Complete Guide with Examples
 *
 * Run this file: node promises-guide.js
 *
 * A Promise represents the future result of an asynchronous operation.
 * It starts in "pending" state, then becomes "fulfilled" (success) or "rejected" (failure).
 */

console.log("=== 1. Creating a Basic Promise ===\n");

// new Promise() takes an "executor" function with resolve and reject callbacks
const myPromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    // resolve() marks the promise as FULFILLED with a value
    resolve("Operation succeeded!");
  } else {
    // reject() marks the promise as REJECTED with an error/reason
    reject(new Error("Operation failed!"));
  }
});

myPromise.then((message) => {
  console.log("Fulfilled:", message);
});


console.log("\n=== 2. Simulating Async Work with setTimeout ===\n");

/**
 * Returns a Promise that resolves after the given number of seconds.
 * This mimics real async tasks like API calls or file reads.
 */
function wait(seconds) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Waited ${seconds} second(s)`);
    }, seconds * 1000);
  });
}

// wait() returns a Promise immediately — the rest of your code keeps running
wait(1).then((message) => {
  console.log(message);
});


console.log("\n=== 3. Success and Failure (resolve vs reject) ===\n");

function divide(a, b) {
  return new Promise((resolve, reject) => {
    if (b === 0) {
      reject(new Error("Cannot divide by zero"));
      return; // stop here — don't call resolve after reject
    }
    resolve(a / b);
  });
}

divide(10, 2)
  .then((result) => console.log("10 / 2 =", result))
  .catch((error) => console.error("Error:", error.message));

divide(10, 0)
  .then((result) => console.log(result))
  .catch((error) => console.error("10 / 0 error:", error.message));


console.log("\n=== 4. Chaining .then() Calls ===\n");

// Each .then() returns a NEW promise, so you can chain them
Promise.resolve(5)
  .then((value) => {
    console.log("Step 1 — received:", value);
    return value * 2; // returned value is passed to the next .then()
  })
  .then((doubled) => {
    console.log("Step 2 — doubled:", doubled);
    return doubled + 10;
  })
  .then((final) => {
    console.log("Step 3 — final:", final);
  })
  .catch((error) => {
    // .catch() handles rejection from ANY step in the chain above
    console.error("Chain failed:", error.message);
  })
  .finally(() => {
    // .finally() always runs — useful for cleanup (hide loading spinner, etc.)
    console.log("Chain finished (success or failure)");
  });


console.log("\n=== 5. Promise.resolve() and Promise.reject() ===\n");

// Shorthand for an already-fulfilled promise
const fulfilled = Promise.resolve(42);
fulfilled.then((val) => console.log("Promise.resolve:", val));

// Shorthand for an already-rejected promise
const rejected = Promise.reject(new Error("Instant failure"));
rejected.catch((err) => console.error("Promise.reject:", err.message));


console.log("\n=== 6. Wrapping a Callback-Style API ===\n");

/**
 * Many older Node/browser APIs use callbacks: fn(arg, (err, result) => {})
 * You can wrap them in a Promise for cleaner async code.
 */
function fakeReadFile(filename) {
  return new Promise((resolve, reject) => {
    // Simulating fs.readFile-style callback API
    setTimeout(() => {
      if (filename.endsWith(".txt")) {
        resolve(`Contents of ${filename}`);
      } else {
        reject(new Error(`File not found: ${filename}`));
      }
    }, 500);
  });
}

fakeReadFile("notes.txt")
  .then((content) => console.log("File read:", content))
  .catch((err) => console.error(err.message));

fakeReadFile("missing.pdf")
  .then((content) => console.log(content))
  .catch((err) => console.error("Read failed:", err.message));


console.log("\n=== 7. async / await (Promise Syntactic Sugar) ===\n");

// async functions ALWAYS return a Promise
async function getGreeting() {
  return "Hello from async!"; // same as: return Promise.resolve("Hello from async!")
}

getGreeting().then((msg) => console.log(msg));

// await pauses inside the async function until the promise settles
async function loadUserData() {
  try {
    const waitMsg = await wait(1); // waits for promise, returns resolved value
    console.log("await result:", waitMsg);

    const quotient = await divide(20, 4);
    console.log("await divide:", quotient);

    // throw inside async = rejected promise
    // const bad = await divide(1, 0); // would jump to catch
  } catch (error) {
    console.error("async/await caught:", error.message);
  }
}

loadUserData();


console.log("\n=== 8. Combining Promises ===\n");

// Promise.all — waits for ALL to succeed; fails fast on first rejection
Promise.all([
  Promise.resolve("A"),
  Promise.resolve("B"),
  Promise.resolve("C"),
]).then((values) => {
  console.log("Promise.all:", values); // ["A", "B", "C"]
});

// Promise.race — first promise to settle (fulfill OR reject) wins
const fast = new Promise((resolve) =>
  setTimeout(() => resolve("fast wins"), 100)
);
const slow = new Promise((resolve) =>
  setTimeout(() => resolve("slow wins"), 500)
);

Promise.race([fast, slow]).then((winner) => {
  console.log("Promise.race:", winner); // "fast wins"
});

// Promise.allSettled — waits for all; never throws; gives status per promise
Promise.allSettled([
  Promise.resolve("ok"),
  Promise.reject("failed"),
]).then((results) => {
  console.log("Promise.allSettled:", results);
  // [
  //   { status: "fulfilled", value: "ok" },
  //   { status: "rejected", reason: "failed" }
  // ]
});


console.log("\n=== 9. Reusable Promise Template ===\n");

function doSomethingAsync() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        const ok = Math.random() > 0.3;

        if (ok) {
          resolve({ data: "success", timestamp: Date.now() });
        } else {
          reject(new Error("Random failure — try again"));
        }
      }, 800);
    } catch (err) {
      // Catch synchronous errors inside the executor
      reject(err);
    }
  });
}

doSomethingAsync()
  .then((result) => console.log("Template success:", result))
  .catch((err) => console.error("Template error:", err.message));


console.log("\n=== 10. Common Mistake: Forgetting to return ===\n");

function fetchUser() {
  return Promise.resolve({ id: 1, name: "Ali" });
}

function fetchOrders(userId) {
  return Promise.resolve([{ id: 101, userId }, { id: 102, userId }]);
}

// WRONG — next .then receives undefined because fetchOrders result wasn't returned
fetchUser().then((user) => {
  fetchOrders(user.id); // missing return!
});

// RIGHT — return the inner promise so the chain continues
fetchUser()
  .then((user) => {
    return fetchOrders(user.id); // return passes orders to next .then
  })
  .then((orders) => {
    console.log("Chained orders:", orders);
  });


/**
 * PROMISE STATES (summary)
 * ------------------------
 * pending   → operation in progress
 * fulfilled → resolve(value) was called — use .then()
 * rejected  → reject(reason) was called — use .catch()
 *
 * Once settled (fulfilled or rejected), a promise cannot change state again.
 */
