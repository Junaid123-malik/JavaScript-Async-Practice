# JavaScript Async Practice 🚀

## Overview
This project is a practice session focused on understanding asynchronous JavaScript concepts and execution flow.  
I explored how JavaScript handles callbacks, timers, promises, and asynchronous operations behind the scenes.

---

## Concepts Practiced
- `setTimeout()`
- Callback Functions
- Dynamic Script Loading
- Promises
- `Promise.all()`
- Error Handling using `.catch()`
- JavaScript Execution Flow
- Async vs Sync behavior

---

## Code Highlights

### Using `setTimeout()`
```js
setTimeout(() => {
    console.log("I am inside settimeout")
}, 1000);

setTimeout(() => {
    console.log("I am inside settimeout 2")
}, 0);
```

### Callback Functions
```js
const callback = (arg) => {
    console.log(arg)
    fn()
    color()
}
```

### Dynamic Script Loading
```js
const loadscript = (src, callback) => {
    let sc = document.createElement("script")
    sc.src = src
    document.head.append(sc)

    sc.onload = () => callback("juni")
}
```

### Working with Promises
```js
let prom1 = new Promise((resolve, reject) => {
    let a = Math.random()

    if(a < 0.5){
        reject("No random number was supporting you")
    }
    else{
        setTimeout(() => {
            resolve("juni1")
        }, 3000);
    }
})
```

### Using `Promise.all()`
```js
Promise.all([prom1, prom2])
.then((data) => {
    console.log(data);
})
.catch((err) => {
    console.log(err);
})
```

---

## What I Learned
- How asynchronous JavaScript works
- Understanding callback execution
- Difference between synchronous and asynchronous code
- How promises handle success and failure
- Managing multiple promises using `Promise.all()`
- Basics of the JavaScript event loop

---

## Challenges Faced
- Understanding execution order
- Handling asynchronous timing correctly
- Managing callback behavior
- Promise rejection handling

---

## Key Takeaways
- JavaScript executes async tasks using the event loop
- `setTimeout(..., 0)` does not execute immediately
- Promises make async code cleaner and easier to manage
- `Promise.all()` waits for all promises to complete

---

## Technologies Used
- JavaScript (ES6)

---

## Practice Goal
The main goal of this practice was to strengthen my understanding of asynchronous programming and improve problem-solving skills in JavaScript.

---

## Future Improvements
- Practice `async/await`
- Explore Fetch API
- Learn API handling
- Study advanced promise methods

---

## Author
### Junaid 💻
Passionate about learning JavaScript, React, and modern web development.

```
