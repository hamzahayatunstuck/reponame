/**
 * Assignment 1 — Async Student Grade Fetcher (Solution)
 * Run: node assignment1.js
 *
 * This file demonstrates: Promises, .then/.catch, async/await,
 * arrow functions, spread/rest, destructuring, template literals,
 * map, filter, and for...of.
 */

// const = value won't be reassigned. let = value may change later.
const DEFAULT_STATUS = { status: "active" };
const PASSING_SCORE = 50;

/**
 * simulateFetch — arrow function that returns a Promise.
 *
 * A Promise wraps work that finishes later (async). We use setTimeout
 * to fake a 1-second network delay, then call resolve() with data
 * or reject() if something went wrong.
 */
const simulateFetch = () =>
  new Promise((resolve, reject) => {
    const students = [
      { id: 1, name: "Ali", score: 45 },
      { id: 2, name: "Sara", score: 78 },
      { id: 3, name: "Omar", score: 92 },
      { id: 4, name: "Hina", score: 38 },
      { id: 5, name: "Bilal", score: 55 },
    ];

    setTimeout(() => {
      const success = true;
      if (success) {
        resolve(students);
      } else {
        reject(new Error("Server unreachable"));
      }
    }, 1000);
  });

/**
 * formatReport — uses a REST parameter (...labels).
 *
 * Rest collects all extra arguments into an array.
 * Example: formatReport(student, "honors", "active")
 *          → labels = ["honors", "active"]
 */
const formatReport = (student, ...labels) => {
  // Destructuring pulls name and score out of the student object.
  const { name, score } = student;

  // Template literal (backticks) lets us embed variables with ${}.
  const labelText = labels.join(", ");
  return `${name} — ${score} (${labelText})`;
};

/**
 * getPassingStudents — async arrow function.
 *
 * async marks a function that can use await inside.
 * await pauses until the Promise settles, then gives you the result.
 */
const getPassingStudents = async () => {
  try {
    const students = await simulateFetch();

    // SPREAD (...): merge default status into each student object.
    // { ...DEFAULT_STATUS, ...student } copies both objects;
    // student properties overwrite defaults if names clash.
    const enriched = students.map((student) => ({
      ...DEFAULT_STATUS,
      ...student,
    }));

    // filter + arrow function: keep only students who passed.
    const passing = enriched.filter((student) => student.score >= PASSING_SCORE);

    // for...of loops over each item in an array (cleaner than index loops).
    for (const student of passing) {
      const report = formatReport(student, "honors", student.status);
      console.log(report);
    }
  } catch (error) {
    console.error("Error in getPassingStudents:", error.message);
  }
};

/**
 * demoThenCatch — shows the Promise chain style (.then / .catch).
 *
 * .then runs when the Promise resolves; .catch handles rejection.
 * Each .then can return a value that flows to the next .then.
 */
const demoThenCatch = () =>
  simulateFetch()
    .then((students) => {
      // Destructuring inside .then callback.
      const summary = students.map(({ name, score }) => `${name}: ${score}`);
      console.log("All students:", summary.join(" | "));

      // Spread into a new array so we don't mutate the original.
      return [...students];
    })
    .then((copiedStudents) => {
      console.log('copiedStudents:', copiedStudents);
      const passCount = copiedStudents.filter((s) => s.score >= PASSING_SCORE).length;
      console.log(`Passing count (via .then chain): ${passCount}`);
    })
    .catch((error) => {
      console.error("Fetch failed:", error.message);
    });

// Run everything in order so console output is easy to follow.
const main = async () => {
  console.log("=== Assignment 1: Async Student Grade Fetcher ===\n");

  console.log("--- Part A: .then() / .catch() chain ---");
  await demoThenCatch();

  console.log("\n--- Part B: async / await + for...of ---");
  await getPassingStudents();

  console.log("\nDone.");
};

main();
