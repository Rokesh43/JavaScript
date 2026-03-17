let a=10;

let b=a;

console.log(a);
console.log(b);

b=15;

console.log(b);





let obj={
    name:"Rokesh",
    age:22,
    email:"rokesh@gmail.com"
}

// let obj2=obj

// console.log(obj);

// console.log(obj2);

// obj2.age=50

// console.log(obj);
// console.log(obj2);

// obj.name="Roki"

// console.log(obj);
// console.log(obj2);

// let obj3={...obj}

// obj3.name="Roki"

// console.log(obj3);
// console.log(obj);

// let obj4=Object.assign({},obj)
// console.log(obj4);


let obj1={
    name:"dhoni",
    team:"india",
    role:"captain",
    retired:"true",
    local:{
        teamName:"Csk",
        hisRole:"wk",
        isHeretired:false
    }
}

// let obj2={...obj1}

// obj2.role="WicketKeeper"

// console.log(obj2);
// console.log(obj1);

// obj2.local.hisRole="captain"

let obj2=JSON.parse(JSON.stringify(obj1))

obj2.local.hisRole="caption"
console.log(obj2);
console.log(obj1);


let obj3=structuredClone(obj1)

console.log(obj1);
console.log(obj3);












