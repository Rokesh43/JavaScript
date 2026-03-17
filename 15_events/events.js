let mybtn=document.querySelectorAll("button")[0]

let myHeader=document.getElementsByTagName("h1")[0]

mybtn.addEventListener("click",()=>{
   if (myHeader.innerHTML=="Virat") {
     myHeader.innerHTML="King Kholi"
    
   }
   else{
    myHeader.innerHTML="Virat"
   }
    
})

let myInput=document.querySelectorAll("input")[0]

mybtn.addEventListener("click",()=>{

   if (myInput.type=="password") {
        myInput.type="text"
        mybtn.innerHTML="hide"
    
   }
   else{
     myInput.type="password"
     mybtn.innerHTML="show"
   }
})




//display image
let displayBtn=document.querySelectorAll("button")[1]

let myImg=document.getElementsByTagName("img")[0]

displayBtn.addEventListener("click",()=>{
    if (myImg.style.display=="none") {
        myImg.style.display="inline-block"
        
    }
    else{
        myImg.style.display="none"
    }
})



