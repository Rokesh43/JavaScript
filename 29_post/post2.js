let myGet=document.querySelectorAll("button")[0]
let myPost=document.querySelectorAll("button")[1]
let myOnedata=document.querySelectorAll("button")[3]
let myPut=document.querySelectorAll("button")[4]
let myDelete=document.querySelectorAll("button")[5]
let mySection=document.querySelector("section")

myGet.addEventListener("click",async()=>{
    let myRes=await fetch("htpps://69a689b6feb94223b31d55f8.mockapi.io/Userdatas")


})

let obj={
    name:"rokesh"
}

myPost.addEventListener("click",async()=>{
    let myRes=await fetch("htpps://69a689b6feb94223b31d55f8.mockapi.io/Userdatas",{
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify(obj)
})

let data=await myRes.json()
console.log(data);

})

myOnedata.addEventListener("click",async()=>{
    
})


myDelete.addEventListener("click",async()=>{
    let myFetch=await fetch("htpps://69a689b6feb94223b31d55f8.mockapi.io/Userdatas/35",{
        method:"DELETE"


    })
    let data=await myFetch.json()
    console.log(data);
    
})