let myText=document.querySelector("textarea")
let myBtn=document.querySelector("button")
let mySelect=document.querySelector("select")

let allVoices=null

speechSynthesis.addEventListener("voiceschanged",()=>{
    
     allVoices=speechSynthesis.getVoices()
    
})

myBtn.addEventListener("click",()=>{

   let mySpeak=new SpeechSynthesisUtterance(myText.value)
   console.log(allVoices);
   
    mySpeak.voice=allVoices[304]
    speechSynthesis.speak(mySpeak)
 
    
})


