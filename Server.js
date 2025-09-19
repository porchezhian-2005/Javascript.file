const http = require('http');
const fs = require('fs');

const server =  http.createServer((req,res)=>{
  
    
    fs.readFile('./docs/html.txt', (err, data)=>{
        if(err){
            console.log("Error");
            
          res.setHeader("Content-Type", "text/plain");
          res.write("Full stack developer");
         res.end();
            
        }
        else{
            res.write(data)
            res.end();
        }
    })

    
    
});

server.listen(3000, 'localhost', ()=>{
    console.log("server listing");
    

})
