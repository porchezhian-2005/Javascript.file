function Add(){
    this.a = 5;
    this.b = 10;
    this.add = function(c){
        return this.a + this.b+c;   
     }
}
let sum = new Add();
console.log(sum.add(4));
