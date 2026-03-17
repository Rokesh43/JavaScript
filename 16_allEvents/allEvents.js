let myInput=document.querySelector("input")

let myButton=document.querySelectorAll("button")[0]

let myPara=document.querySelector("p")

// myButton.addEventListener("click",()=>{
//     console.log("my msg from add event listner");
    
// })

// //element property
// myButton.onclick=()=>{
//     console.log("i am from element property of onclick");
    
// }

//html attribute
// function abc(){
//     console.log("i am from js");    
// }

let myButton2=document.querySelectorAll("button")[1]

// myButton.onclick=()=>{
//     if (myPara.innerHTML=="Paragraph change") {
//         myPara.innerHTML="paragraph change in onclick element property"
        
//     }
//     else{
//         myPara.innerHTML="Paragraph change"
//     }
// }

// function abc(){
//     myPara.innerHTML="Paragraph change in attributes";
    
// }

// myInput.addEventListener("keypress",()=>{
//     console.log("hello");
    
// })

// myButton.addEventListener("click",()=>{
//     console.log("i am click");
    
// })

// myButton.addEventListener("dblclick",()=>{
//     console.log("i am double click");
    
// })

// myButton.addEventListener("mouseover",()=>{
//     console.log("i am mouse over");
    
// })
// myButton.addEventListener("mouseout",()=>{
//     console.log("i am mouse out");
    
// })


// let myHeader=document.querySelector("h1")
// myHeader.addEventListener("mouseover",()=>{
//     myHeader.style.fontSize="30px"
// })


let noBtn=document.querySelector(".no")


let left=60


noBtn.addEventListener("mouseover",()=>{
    
    if(left<95){
        left=-left
    }
    else if(left>95){
        left=left-5
    }

    noBtn.style.left=`${left}%`


    
})

