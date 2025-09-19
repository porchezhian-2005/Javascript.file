let a = undefined;

 try{ 
    console.log(a.name);
    
 }
 catch(err){
    throw new TypeError("error occured");
    
 }