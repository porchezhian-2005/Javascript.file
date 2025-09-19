// Initialization , Validation , Updation
// Entry control loop
//while loop
let prompt = require("prompt-sync")()
let num = Number(prompt("Enter the number: "))

do {
    console.log(num);
    num++;
    
} while (num <=10);

console.log("Outside loop");

while (num <=10) {
    console.log(num);
    num++;
} 
console.log("Outside the loop");
for(let num=9 ; num<=10; num++){
    console.log(num);
    
}


    

