class Person{
  
    constructor(name , age){
        this.name = name;
        this.age = age;
    }
    introduce(){
        console.log(`Hi this ${this.name} and my age is ${this.age}`)
    }
}
let p1= new Person('Alice' , 23);
let p2 = new Person('Harry', 32);

p1.introduce();
p2.introduce();