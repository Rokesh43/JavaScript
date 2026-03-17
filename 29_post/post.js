let myGet=document.querySelectorAll("button")[0]
let myPost=document.querySelectorAll("button")[1]

let mySection=document.querySelector("section")

myGet.addEventListener("click",async()=>{
    mySection.innerHTML=" "
    let myRes=await fetch("https://api.escuelajs.co/api/v1/users")

    let data=await myRes.json()
    console.log(data);

    data.forEach((e)=>{
        let myImg=document.createElement("img")
        myImg.src=e.avator
        let myH1=document.createElement("h1")
        myH1.innerHTML=e.name

        mySection.append(myImg,myH1)

    })
    


})

let obj={
    name:"rokesh",
    email:"rokeshp2003@gmail.com",
    password:1234
}

myPost.addEventListener("click",async()=>{
    let res=await fetch("https://api.escuelajs.co/api/v1/users",{method:"POST",headers:{"Content-Type":"application|json"},body:JSON.stringify(obj)})

})











































