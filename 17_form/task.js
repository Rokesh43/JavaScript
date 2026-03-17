let section=document.querySelector("section")
let div=document.querySelector("div")
let button=document.querySelector("button")

section.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("i am from section");
    
})

div.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("i am from div");
    
})
button.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("i am from button");
    
})