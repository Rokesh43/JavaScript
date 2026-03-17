// var a=10;

// console.log(a);

// var a=100;

// console.log(a);

// let b=100;
//    b=200;
//    console.log(b);


//    const c=500;
 

//    var e;
  
//    console.log(e);

//    let d;

//    console.log(d);

//globle scope
//block scope
//function scope or local scope

var a=10;
let b=30;
const c=40;

console.log(a,b,c);
console.log("this area is global scope");

{
    var d=500
    let e=600
    const f=700;
    console.log(d,e,f)
    
    console.log(a,b,c);
    console.log("this area is scope");
}
console.log("global scope");
console.log(d);


abc()
function abc(){
    var x=1000
    let y=2000
    const z=3000

    console.log(x,y,z);
    
   
    console.log(a,b,c);
    console.log("this area is local scope or function scope");
}
console.log();



