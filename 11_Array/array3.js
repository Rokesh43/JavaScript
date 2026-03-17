let ipl=["mi","csk","kkr","rcb","rr","gt","kx1","lsg","srh","dc"];


let num=[1,2,3,4,5,6];

let resultSome=num.some((e)=>{               // some method is one even is possible return true
    if (e%2==0) {
        return e
    }
})

console.log(resultSome);

let resultEvery=num.every((e)=>{            //every method is any one odd is return false
    if (e%2==0) {
       return e 
    }
})

console.log(resultEvery);

let resultReduce=num.reduce((a,e,i,arr)=>{       //let to right
    // console.log(a,e);

    return a+e
    
})

console.log(resultReduce);

let resultReduceRight=num.reduceRight((a,e,i,arr)=>{
    console.log(a,e);

    return a+e
    
})

console.log(resultReduceRight);

let arr=["biryani","idli","dosai","pongal"];

console.log(arr.toString());

console.log(arr.join(" "));



//similar to string method

console.log(arr.indexOf("biryani"));
console.log(arr.lastIndexOf("biriyani"));
console.log(arr.includes("briyani"));
console.log();