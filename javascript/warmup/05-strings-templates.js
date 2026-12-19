// 05 STRINGS AND TEMPLATE LITERALS - fix the broken code
//
// How to run: open runner.html, pick this file. (Or in a terminal: node 05-strings-templates.js)
//
// LEVEL 1: the file will not run. Read the error, fix it, run again. Repeat.
// LEVEL 2: it runs, but some answers are wrong. Compare each line with its GOAL comment.
// LEVEL 3: make it better. The tasks are at the bottom.
//
// Reminder: strings never change in place. A method like trim() RETURNS a new string,
//           so you must keep the result. Backticks `like this ${value}` build text with values inside.

// ---------- PART 1 ----------
// GOAL: prints It's done
const message = 'It's done'
console.log("P1:", message)

// ---------- PART 2 ----------
// GOAL: prints Total: KSh 250.00
const amount = 250
console.log(`Total: KSh ${amount.toFixed(2}`)

// ---------- PART 3 ----------
// GOAL: prints [Wanjiru] with no spaces inside the brackets
const typed = "   Wanjiru  "
typed.trim()
console.log("P3: [" + typed + "]")

// ---------- PART 4 ----------
// GOAL: found is true (the search should ignore capital letters)
const note = "Lunch money"
const found = note.includes("lunch")
console.log("P4 found:", found)

// ---------- PART 5 ----------
// GOAL: slug is "bus-fare-to-town"
const title = "Bus Fare To Town"
const slug = title.toLowerCase().split(" ").join()
console.log("P5 slug:", slug)

// ---------- PART 6 ----------
// GOAL: sum is the number 8 (the output should end with: number)
const a = "5"
const b = 3
const sum = a + b
console.log("P6 sum:", sum, typeof sum)

// ---------- LEVEL 3: make it better (after everything above matches) ----------
// Remove the // in front of each console.log line to test your work.
//
// 1. titleCase(text): capitalise the first letter of every word.
//    console.log("U1:", titleCase("bus fare to town"))     // expected: Bus Fare To Town
//
// 2. truncate(text, max): if text is longer than max, keep the first max characters and add "...".
//    console.log("U2:", truncate("Dinner with the whole family", 10), "|", truncate("Tea", 10))
//    // expected: Dinner wit... | Tea
//
// 3. formatKsh(n): turn 12000 into "KSh 12,000". Look up toLocaleString("en-US").
//    console.log("U3:", formatKsh(12000), "|", formatKsh(250))   // expected: KSh 12,000 | KSh 250

// ---------- EXPECTED OUTPUT for levels 1 and 2 (peek only when you are done, or really stuck) ----------
// P1: It's done
// Total: KSh 250.00
// P3: [Wanjiru]
// P4 found: true
// P5 slug: bus-fare-to-town
// P6 sum: 8 number
