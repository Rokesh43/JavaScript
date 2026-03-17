let myInput=document.querySelector("input")

let myButton=document.querySelector("button")

let myUl=document.querySelector("ul")


myButton.addEventListener("click",()=>{
//     myUl.innerHTML+=`<li> ${myInput.value}</li>`

let myLi=document.createElement("li")
myLi.innerHTML=myInput.value
myUl.append(myLi)

let myDelBtn=document.createElement("button")
myDelBtn.innerHTML="Deleted"
myLi.append(myDelBtn)

myInput.value=""

myDelBtn.addEventListener("dblclick",()=>{
    myLi.style.textDecoration="line-through"
})

})

