// let email=document.querySelectorAll("input")[0]
// let password=document.querySelectorAll("input")[1]


// email.addEventListener("input",(event)=>{
//     console.log(event.target);
    
// })

// password.addEventListener("input",(event)=>{
//     console.log(event.target);
    
// })


// let allInput=document.querySelectorAll("input")

// allInput.forEach((ele)=>{
//     ele.addEventListener("input",(event)=>{
//         console.log(event.target.value);

//     })
// })

let myForm=document.querySelector("form")

myForm.addEventListener("submit",(event)=>{

    event.preventDefault()
    console.log(event);
    
})
