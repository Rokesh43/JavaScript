setTimeout(()=>{
    console.log("hello from js");
    
},5000);


// setInterval(()=>{
//     console.log("i am interval");
    
// },2000);

let count=0;
let abc=setInterval(()=>{
    count++;
    console.log(count);

    if (count==5) {
        clearInterval(abc);
        
    }
    

},2000)