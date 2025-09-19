
// let l=9; // variable declaration and initialization 

// function showGlobal() { //  function creates named showGlobal()
//   console.log(l); // prinitng the globalVar variale inside the block of function
// }

// showGlobal();// calling the function
// console.log(l); // outside the block of code.

function inner(){
    let greeting = "World"

    function outer(){
        let greet = ("Hello "+ greeting)
         console.log(greet);
         
        
    }
    outer()
}
inner()