let obj={
    name:"Rokesh",
    email:"rokeshp2003@gmail.com",
    phone:6369379834
}

let wc=["India","pakistan","south africa","west indies","srilanka"]

console.log(wc.toString());
console.log(wc.join());

console.log(JSON.stringify(wc));

let jsonWc=JSON.stringify(wc)
console.log(typeof jsonWc);

console.log(JSON.stringify(obj));

let strArr=`[1,2,3,4]`

console.log(typeof strArr);

console.log(JSON.parse(strArr));





