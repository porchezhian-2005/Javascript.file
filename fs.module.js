let fs = require('fs');

if(! fs.existsSync('./practice')){
  fs.mkdir('./practice', (err)=>{
    if(err)
      console.log("Error occurs while creating a file");
    else
      console.log("folder created!");
      
      
  })
}
else{
  console.log("folder already exist");
  
}

if(! fs.existsSync('./practice/todo.txt')){

fs.writeFile('./practice/todo.txt','Hi this is an information which is used to perform!',(err) => {
     if(err){
      console.log("error occurs");
      
     }
     else{
      console.log("file created");
      
     }
})
}
else{
  console.log("File already exists");
  
}

if(! fs.existsSync('./practice/todo.txt')){
  fs.readFile('./practice/todo.txt', 'utf-8',(err,data) =>{
    if(err){
      console.log("error occurs");
      console.log(data.toString());
      
    }
    else{
      console.log("File readed");
      
    }
  })
}
else{
  console.log("File readed already!");
  
}
if(fs.existsSync('./practice/todo.txt')){
fs.appendFile('./practice/todo.txt' , '\n Practice file system module\n',(err)=>{
  if(err){
    console.log("error occurs");
    
  }
  else{
    console.log("File updated");
    
  }
})
}
else{
  console.log("file already updated");
  
}

if( fs.existsSync('./practice/todo.txt')){

fs.rename('./practice/todo.txt', './practice/task.txt', (err) => {
  if(err){
    console.log('Error occurs');
  }
  else{
    console.log('file renamed');
    
  }
})
}
else{
  console.log("File already renamed");
  
}

fs.unlink('./practice/task.txt',(err)=>{
  if(err){
    console.log('error');
    
  }
  else{
    console.log("File deleted");
    
  }
})




fs.rmdir('./practice', (err) => {
    if (err) {
        console.log('Error:');
    } else {
        console.log('Folder deleted successfully!');
    }
});

