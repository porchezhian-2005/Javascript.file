let student = {
    name : "Prakash",
    age : 33,
    course : "Backend development",
}
console.log(student.name);
console.log(student.age);
student.marks = 85;
student.course = "Full stack development";

delete (student.marks);
console.log(Object.keys(student));

let os = require('os');
console.log(os); 

setTimeout(()=>{
    console.log("This is timeout function");
    clearInterval(OpFunc);
    
}, 5000)

const OpFunc = setInterval(()=> {
    console.log("This is time interval function");
    
},1000)

console.log(__dirname);
console.log(__filename);







