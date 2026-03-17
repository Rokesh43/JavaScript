let myDiv=document.querySelector("div")
let myH1=document.querySelector("h1")
let myPara=document.querySelector("p")
let myBtn=document.querySelector("button")

// myDiv.removeChild(myPara)
// myPara.remove()

myBtn.addEventListener("click",()=>{
    myPara.remove()
})