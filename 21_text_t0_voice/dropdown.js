let mySelect=document.querySelector("select")

let storage=["tamilnadu","kerala","andhra","delhi","mumbai","karnataka","telegana","punjab","kolkatta"]

storage.sort()

storage.forEach((e,i,arr)=>{

    let myOption=document.createElement("option")
    myOption.innerHTML=e
    mySelect.append(myOption)



})
mySelect.addEventListener("input",()=>{
    console.log(mySelect.value);
    
})
