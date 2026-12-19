// 07 REACT PREP: UPDATE WITHOUT CHANGING THE ORIGINAL - fix the broken code
//
// How to run: open runner.html, pick this file. (Or in a terminal: node 07-react-prep-updates.js)
//
// In React you never change state directly. You build a NEW array or object and hand it over.
// Every function below must return a NEW value and leave its input untouched.
// The test at the bottom prints "changed original? true" when a function broke that rule.
// You want false on every line.
//
// LEVEL 1: the file will not run. Read the error, fix it, run again. Repeat.
// LEVEL 2: it runs, but some functions break the rule or give wrong results.
// LEVEL 3: make it better. The tasks are at the bottom.
//
// Reminder: [...list, item] makes a new array with item added
//           list.filter(...) and list.map(...) both return new arrays
//           { ...obj, amount: 5 } makes a new object with one value changed
//           list.push, list.splice, list.sort and obj.x = ... all CHANGE the original

const start = [
  { id: 1, name: "Rent", amount: 12000, done: false },
  { id: 2, name: "Lunch", amount: 250, done: false }
  { id: 3, name: "Jeans", amount: 1800, done: true },
]

// GOAL: returns a new array with the item added at the end
function addExpense(list, item) {
  list.push(item)
  return list
}

// GOAL: returns a new array without the expense that has this id
function removeExpense(list, id) {
  const index = list.findIndex(e => e.id === id)
  list.splice(index, 1)
  return list
}

// GOAL: returns a new array where the expense with this id has its amount changed
function updateAmount(list, id, amount) {
  return list.map(e => {
    if (e.id === id) {
      e.amount = amount
    }
    return e
  })
}

// GOAL: returns a new array where the expense with this id has done flipped (true <-> false)
const toggleDone = (list, id) => list.map(e => e.id === id ? { ...e, done: !e.done } : e

// GOAL: returns a new array WITHOUT the finished ones (the ones with done: true)
function clearDone(list) {
  return list.filter(e => e.done)
}

// ---------- the test (do not change) ----------
function check(label, fn) {
  const before = JSON.stringify(start)
  const result = fn(start)
  const changed = JSON.stringify(start) !== before
  const summary = result.map(e => e.name + ":" + e.amount + ":" + e.done)
  console.log(label, "-> changed original?", changed, "|", JSON.stringify(summary))
}

check("add", list => addExpense(list, { id: 4, name: "Tea", amount: 50, done: false }))
check("remove", list => removeExpense(list, 2))
check("update", list => updateAmount(list, 2, 300))
check("toggle", list => toggleDone(list, 1))
check("clear", list => clearDone(list))

// ---------- LEVEL 3: make it better (after everything above matches) ----------
// Remove the // in front of each console.log line to test your work.
//
// 1. makeState(initial): this is how React's useState works, in miniature.
//    It returns [get, set]. get() returns the current value. set(newValue) replaces it.
//    The value lives in a closure, not in a global variable.
//    const [getList, setList] = makeState(start)
//    setList(addExpense(getList(), { id: 9, name: "Soda", amount: 70, done: false }))
//    console.log("U1:", getList().length, start.length)      // expected: 4 3
//
// 2. Let set accept EITHER a value OR a function that receives the previous value
//    (React calls this a functional update).
//    const [getN, setN] = makeState(10)
//    setN(prev => prev + 1)
//    setN(prev => prev + 1)
//    console.log("U2:", getN())                              // expected: 12
//
// 3. totalOf(list): add up all the amounts with reduce.
//    console.log("U3:", totalOf(start))                      // expected: 14050

// ---------- EXPECTED OUTPUT for levels 1 and 2 (peek only when you are done, or really stuck) ----------
// add -> changed original? false | ["Rent:12000:false","Lunch:250:false","Jeans:1800:true","Tea:50:false"]
// remove -> changed original? false | ["Rent:12000:false","Jeans:1800:true"]
// update -> changed original? false | ["Rent:12000:false","Lunch:300:false","Jeans:1800:true"]
// toggle -> changed original? false | ["Rent:12000:true","Lunch:250:false","Jeans:1800:true"]
// clear -> changed original? false | ["Rent:12000:false","Lunch:250:false"]
