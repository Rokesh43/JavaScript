// let myImg=document.querySelectorAll("img")[0]

// let storage=["img1.webp","img2.jpg","img3.jpg"];

// let index=0

// setInterval(()=>{
//     index++
//     myImg.src=storage[index]
// },3000)


let myImg=document.querySelectorAll("img")[0]
let myheader=document.querySelectorAll("h1")[0]

let storage=[{name:"Virat",img:"img1.webp"},{name:"dhoni",img:"img2.jpg"},{name:"rohit",img:"img3.jpg"}]

let count=0



let myPreviousbtn = document.querySelectorAll("button")[0]
let myNextBtn = document.querySelectorAll("button")[1]

myNextBtn.addEventListener("click",()=>{

if (count<storage.length-1) {
    count++


}

myheader.innerHTML=storage[count].name
myImg.src=storage[count].img



    
})

myPreviousbtn.addEventListener("click",()=>{
    if (count>0) {
        count--
        
    }
    myheader.innerHTML=storage[count].name
    myImg.src=storage[count].img
})