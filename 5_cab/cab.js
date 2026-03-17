// console.log('Hi');
// console.log("Hello");
// console.log(`bye
//     good night`); multi line string


let a=10
let b=20

console.log('${a}');
console.log("${a}");
console.log(`sum ${a} and ${b} is ${a+b}`); //act as variable

let obj1={
    name:"Rokesh",
    phone:6789543217,

}

let obj2={
    name:'sharvin',
    phone:9812763456,
}

let obj3={
    name:`selva`,
    phone:869076431256

}

function abc(age,email){
    console.log(`my name is ${this.name} , phone is ${this.phone} , age is ${age} and ,email is ${email}`);
    
}
// abc.call(obj1,22,'rokeshp2003@gmail.com')
// abc.call(obj2,21,"sharvin@gmail.com")
// abc.call(obj3,20,`selva@gmail.com`)

// abc.apply(obj1,[21,'rokeshp@gmail.com'])
// abc.apply(obj2,[22,"sharvin@gmail.com"])
// abc.apply(obj3,[20,`selva@gmail.com`])

let newAbc1=abc.bind(obj1,22,"rokesh@gmail.com")
newAbc1()

let newAbc2=abc.bind(obj2,22,"rokesh@gmail.com")
newAbc2()