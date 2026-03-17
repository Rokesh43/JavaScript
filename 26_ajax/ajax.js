let data=fetch()

data.then((e)=>{
    console.log("i am from then");
    console.log(e);
    
    
}).catch((e)=>{
    console.log("i am from catch");
    console.log(e);
    
    
})
