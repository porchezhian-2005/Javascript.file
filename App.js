import express from "express";


let app = express();

app.listen(3000);

app.use('/utility',(req,res,next)=>{
    res.send("Middleware occurs")
    res.sendFile.apply('/utility/task.txt')
    console.log(res.method);
    console.log(res.host);
    console.log(res.method);
    next();
})
app.get('./utility' ,(req,res)=>{
    res.send("server listening")
})

app.get('/utility/develop',(req,res)=>{
    res.send("develop page")
})
    


app.get('/utility/task.txt',(req,res)=>{
    res.send("task page ")
})








