

let prompt = require("prompt-sync")()

let a = Number(prompt("Enter the value: "))
for (let i = 1; i <= a; i++) {
    if (i % 2 == 0) {
        a += 1
      
        continue
    }
}

console.log( a)
