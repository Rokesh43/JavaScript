let ipl=["mi","csk","kkr","rcb","rr","gt","kx1","lsg","srh","dc"];

console.log("foreach loop");

ipl.forEach(function (ele,i,arr){
    console.log(ele,i,arr);
    
})
console.log("for eachloop arrow function");


ipl.forEach((e,i,arr)=>{
    console.log(e,i,arr);
    
})

console.log("map");


ipl.map((e,i,arr)=>{
    console.log(e,i,arr);
    
})

console.log("filter");

ipl.filter((e,i,arr)=>{
    console.log(e,i,arr);
    
})
console.log("find");

ipl.find((e,i,arr)=>{
    console.log(e,i,arr);
    
})

console.log("findIndex");
ipl.findIndex((e,i,arr)=>{
    console.log(e,i,arr);
    
})

