// let obj={
//     name:"Rokesh",
//     email:"rokeshp@gmail.com",
//     phone:6369379834,
//     gender:"male",
//     job:"frontend-developer"
// }

// // console.log(obj.name);

// // console.log(obj["name"]);

// // console.log(obj.email);

// let {name,email,phone,gender,job}=obj

// console.log(obj.name);
// console.log(name);
// console.log(email);
// console.log(phone);
// console.log(gender);
// console.log(job);

// let arr=["India","pakistan","england","newzeland","southAfrica","srilanka"]

// // console.log(arr[0]);

// let [any,second]=arr

// console.log(any);
// console.log(second);


let product={
    name:"laptop",
    brand:"Asus",
    price:50000,
    core:"i5"

}

let {price,core,...obj2}=product
console.log(price);
console.log(core);

console.log(obj2);


let ipl=["csk","mi","rcb","kkr","srh","rr","gt","dl"]

let [a,b,...ipl2]=ipl

console.log(ipl2);

function any(m,n,...para){
    console.log(m);
    console.log(n);
    console.log(para);
    
    
    
    
    
}

any("h1","hello","vanakam","bye")











