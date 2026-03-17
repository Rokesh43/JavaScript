let myBtn=document.querySelector("button")

setTimeout(()=>{
    console.log("hello");
    
},0)

console.log("hiii");

// for(let i=1;i<=10000;i++){
//     console.log("vanakam");
    
// }

let myPromise=new Promise((res,rej)=>{
    res("vanakam")

})

myPromise.then((e)=>{
    console.log(e);
    
   
    
})
console.log("bye");

