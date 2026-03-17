let myForm=document.querySelector("form")

let myUser=document.querySelectorAll("input")[0]
let myPass=document.querySelectorAll("input")[1]

myForm.addEventListener("submit",()=>{
    console.log("i am form");
    console.log(myUser.value);
    console.log(myPass.value);
})
                                                   //submit,reset,input,change,keypress,keydown
myForm.addEventListener("reset",()=>{
    console.log("i am reset");
    
})

myForm.addEventListener("input",()=>{
    console.log(myUser.value);
    
})

myForm.addEventListener("input",()=>{
    console.log(myPass.value);
    
})

window.addEventListener("resize",()=>{                   //load,resize
    console.log("i am  resize");
    console.log(window.innerWidth);
    
    
})

window.addEventListener("scroll",()=>{
    console.log("while scrolling will be executed");
    
})

window.addEventListener("beforeunload",()=>{
    console.log("unload page will be executed");
    
})

