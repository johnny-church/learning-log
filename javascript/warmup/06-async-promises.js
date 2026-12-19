// 06 PROMISES AND ASYNC/AWAIT - fix the broken code
//
// How to run: open runner.html, pick this file. (Or in a terminal: node 06-async-promises.js)
// No internet needed. fakeFetch below pretends to be a network request that takes 100ms.
//
// LEVEL 1: the file will not run. Read the error, fix it, run again. Repeat.
// LEVEL 2: it runs, but some answers are wrong, or something crashes. Compare with the GOAL comments.
// LEVEL 3: make it better. The tasks are at the bottom.
//
// Reminder: a promise is "a result that will arrive later".
//           await waits for it, and only works inside a function marked async.
//           A failed promise throws, so catch it with try/catch.

// Do not change this helper.
function fakeFetch(url) {
  const db = {
    "/countries/ke": { name: "Kenya", capital: "Nairobi", population: 54000000 },
    "/countries/ug": { name: "Uganda", capital: "Kampala", population: 48000000 },
    "/countries/tz": { name: "Tanzania", capital: "Dodoma", population: 65000000 },
  }
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (db[url]) resolve(db[url])
      else reject(new Error("404 not found: " + url))
    }, 100)
  })
}

// ---------- DEMO 1 ----------
// GOAL: prints "D1: Kenya, capital Nairobi"
function demo1() {
  const ke = await fakeFetch("/countries/ke")
  console.log("D1:", ke.name + ", capital " + ke.capital)
}

// ---------- DEMO 2 ----------
// GOAL: prints "D2: Uganda, capital Kampala" (this one uses .then instead of a plain await)
async function demo2() {
  await fakeFetch("/countries/ug").then(data => {
    console.log("D2:", data.name + ", capital " + data.capital)
  }
}

// ---------- DEMO 3 ----------
// GOAL: prints "D3: Tanzania"
async function demo3() {
  const tz = fakeFetch("/countries/tz")
  console.log("D3:", tz.name)
}

// ---------- DEMO 4 ----------
// GOAL: the bad url must NOT crash the program.
//       It prints "D4: failed - 404 not found: /countries/xx" and the program carries on.
async function demo4() {
  const data = await fakeFetch("/countries/xx")
  console.log("D4:", data.name)
}

// ---------- DEMO 5 ----------
// GOAL: waits for all three, then prints "D5: Kenya, Uganda, Tanzania"
async function demo5() {
  const names = []
  const codes = ["ke", "ug", "tz"]
  codes.forEach(async code => {
    const c = await fakeFetch("/countries/" + code)
    names.push(c.name)
  })
  console.log("D5:", names.join(", "))
}

// ---------- DEMO 6 ----------
// GOAL: prints "D6: 54000000"
async function demo6() {
  const pop = await fakeFetch("/countries/ke")
    .then(c => { c.population })
  console.log("D6:", pop)
}

// ---------- run them one after another ----------
async function main() {
  await demo1()
  await demo2()
  await demo3()
  await demo4()
  await demo5()
  await demo6()
  console.log("all done")
}
main()

// ---------- LEVEL 3: make it better (after everything above matches) ----------
// Write these ABOVE main(), and call them at the end of main() before "all done" to test them.
//
// 1. loadCountry(code): returns "Kenya (Nairobi), population 54000000", or "unknown country: xx"
//    if the fetch fails. Use try/catch inside.
//    expected for "ke": Kenya (Nairobi), population 54000000
//    expected for "xx": unknown country: xx
//
// 2. loadAll(codes): fetch all the codes AT THE SAME TIME with Promise.all and return an array of names.
//    expected for ["ke","tz"]: ["Kenya","Tanzania"]
//
// 3. withTimeout(promise, ms): rejects with Error("timeout") if the promise takes longer than ms.
//    Hint: Promise.race. fakeFetch takes 100ms, so withTimeout(fakeFetch("/countries/ke"), 50)
//    should fail with "timeout", and with 500 it should succeed.

// ---------- EXPECTED OUTPUT for levels 1 and 2 (peek only when you are done, or really stuck) ----------
// D1: Kenya, capital Nairobi
// D2: Uganda, capital Kampala
// D3: Tanzania
// D4: failed - 404 not found: /countries/xx
// D5: Kenya, Uganda, Tanzania
// D6: 54000000
// all done
