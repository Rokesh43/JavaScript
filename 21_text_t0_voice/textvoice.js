let mytxt=document.querySelector("textarea")
let mybtn=document.querySelector("button")
let myselect=document.querySelector("select")

let allvoice=null;
speechSynthesis.addEventListener("voiceschanged",()=>{
    allvoice=speechSynthesis.getVoices();

    allvoice.forEach((e,i,arr)=>{
        let myOption=document.createElement("option")
        myOption.innerHtml=e.name
        myOption.value=e.name

        myselect.append(myOption)
    })
    
})
mybtn.addEventListener("click",()=>{
    let myspeak=new SpeechSynthesisUtterance(mytxt.value)

    let oneVoice=allvoice.find((e)=>{
        if (e.name==myselect.value) {
            return e
            
        }
    })

    console.log(oneVoice);
    
    myspeak.voice=oneVoice

    speechSynthesis.speak(myspeak)
    console.log(speechSynthesis.getVoices())
})