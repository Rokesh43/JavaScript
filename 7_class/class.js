function Abc(x,y,z){
    this.name=x
    this.price=y
    this.rating=z

}

let obj1=new Abc("iphone",150000,4.5)

console.log(obj1);

class Movies{
    constructor(x,y,z){
        this.name=x,
        this.actor=y,
        this.rating=z
    }
}

let obj2=new Movies("Mankatha","Ajith",5)
console.log(obj2);

let obj3=new Movies("Jananayagan","Vijay",5)
console.log(obj3);

let obj4=new Movies("Karupu","Surya",5)
console.log(obj4);


