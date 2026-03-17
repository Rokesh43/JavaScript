// let obj1={
//     name:"Rokesh",
//     age:22,
//     mobile:9876543212

// }
// console.log("age : "+obj1.age);

// obj1.age=21

// console.log("Change age : "+obj1.age)

// obj1.email="rokesh@gmail.com"

// console.log("email : "+obj1.email);

let obj1={}
let obj2={}
let obj3={}

// obj1.name="MS.Dhoni"
// obj1.team="CSK"

// obj2.name="Virat"
// obj2.team="RCB"

// obj3.name="Rohit"
// obj3.team="MI"

// console.log(obj1,obj2,obj3);

function abc(x,y){
    this.name=x
    this.team=y
}

abc.call(obj1,"MS.Dhoni","Csk")

abc.call(obj2,"Virat","RCB")

abc.call(obj3,"Rohit","MI")

console.log(obj1);
console.log(obj2);
console.log(obj3);

let obj4={}
let obj5={}

function add(x,y){
    this.name=x
    this.team=y
}

add.apply(obj4,["pant","DC"])
add.apply(obj5,["Iyer","KXIIP"])

console.log(obj4);
console.log(obj5);






