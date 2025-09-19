let prompt = require('prompt-sync') ()
let a = Number(prompt("Enter the value: "));
let proper = function(a){
    if(a%2 === 0){
        return "Even"
    }
       return "Odd"
}
console.log(proper(a));

