// let myPromise=new Promise((res,rej)=>{
// //   res("success")
//   rej("failure")
// })
// myPromise.then((any)=>{
//     console.log('i am from then');
//     console.log(any);
    
    
// }).catch((xyz)=>{
//     console.log('i am from catch');
//     console.log(xyz);
    
    
// }).finally(()=>{
//     console.log('i am from finally');
    
// })


let proposal=new Promise((res,rej)=>{
    console.log('will you marry me');

    let luck=Math.floor(Math.random()*2)
    console.log(luck);

    if (luck) {
        res("he will got chocolate")
        
    }
    else{
        rej("he will get tears")
    }
    
    
})

// proposal.then((a)=>{
//     console.log(a);
// }).catch((a)=>{
//     console.log(a);
    
// }).finally(()=>{
//     console.log("");
    
// })





async function abc(){

    try{
    let res= await proposal
    
    console.log(res);
    }
    catch(e){
        console.log(e);
        
    }
    

}

