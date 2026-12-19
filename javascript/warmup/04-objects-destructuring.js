// 04 OBJECTS AND DESTRUCTURING - fix the broken code
//
// How to run: open runner.html, pick this file. (Or in a terminal: node 04-objects-destructuring.js)
//
// LEVEL 1: the file will not run. Read the error, fix it, run again. Repeat.
// LEVEL 2: it runs, but some answers are wrong. Compare each line with its GOAL comment.
// LEVEL 3: make it better. The tasks are at the bottom.
//
// Reminder: const { name, age } = user       -> take name and age out of user
//           const { name: userName } = user  -> take name out, but call it userName
//           const { address: { city } } = user -> reach inside a nested object

// ---------- PART 1 ----------
// GOAL: a user object with five properties
const user = {
  name: "Wanjiru",
  age: 21,
  role: "student",
  address: { city: "Nyeri", street: "Kenyatta Rd" },
  nickname: null,
}

// ---------- PART 2 ----------
// GOAL: prints "WANJIRU Nyeri"
//const { name1 } = user
const name = user.name.toUpperCase()
const { address: { city } } = user
console.log("P2:", name, city)

// ---------- PART 3 ----------
// GOAL: prints "Wanjiru is 21"
//const { name:username } = user
const { username, age } = user
console.log("P3:", username + " is " + age)

// ---------- PART 4 ----------
// GOAL: displayName is "anonymous", because the nickname is null
const { nickname = "anonymous" } = user
console.log("P4 displayName:", nickname)

// ---------- PART 5 ----------
// GOAL: three lines: "apple: 100", "mango: 40", "pawpaw: 80"
const prices = { apple: 100, mango: 40, pawpaw: 80 }
for (const [key] of Object.entries(prices)) {
  console.log("P5:", key + ": " + prices.key)
}

// ---------- PART 6 ----------
// GOAL: changing the copy must NOT change the original.
//       After the lines below, the original must still say age 21 and city "Nyeri".
const copy = user
copy.age = 99
copy.address.city = "Embu"
console.log("P6 original age:", user.age, "city:", user.address.city)

// ---------- LEVEL 3: make it better (after everything above matches) ----------
// Remove the // in front of each console.log line to test your work.
//
// 1. summarize({ name, address: { city }, role = "guest" }) returns "Name from City (role)".
//    Destructure right in the parameter. Careful: role may be missing.
//    console.log("U1:", summarize(user), "|", summarize({ name: "Otieno", address: { city: "Kisumu" } }))
//    // expected: Wanjiru from Nyeri (student) | Otieno from Kisumu (guest)
//
// 2. itemLines: use Object.entries and map to turn prices into an array of strings.
//    console.log("U2:", itemLines)   // expected: ["apple costs 100","mango costs 40","pawpaw costs 80"]
//
// 3. totalPrice: add up all the values in prices using Object.values and reduce.
//    console.log("U3:", totalPrice)  // expected: 220

// ---------- EXPECTED OUTPUT for levels 1 and 2 (peek only when you are done, or really stuck) ----------
// P2: WANJIRU Nyeri
// P3: Wanjiru is 21
// P4 displayName: anonymous
// P5: apple: 100
// P5: mango: 40
// P5: pawpaw: 80
// P6 original age: 21 city: Nyeri
