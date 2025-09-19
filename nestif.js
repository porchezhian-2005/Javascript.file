let prompt= require("prompt-sync")()

let year =Number(prompt("Enter the year: "));
 
if(year % 4===0){
    if(year % 100===0){
        if(year % 400===0){
            console.log("This is leap year");
            
        }
        else{
            console.log("not a leap year");
            
        }
        
      
    console.log("This is leap year");    
    }
    else{
        console.log("not a leap year");
        
    }
    
    
console.log("this is leap year");
  
}
else{
    console.log("Not a leap year");
    
}