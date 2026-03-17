let main=document.querySelector("main")

// let myFetch=fetch('https://fakestoreapi.com/products')

// myFetch.then((res)=>{
//     console.log(res);

//     let data=res.json()
//     data.then((res)=>{
//         console.log(res);
        
//     })  
// })

async function anyName() {
    let myFetch=await fetch('https://fakestoreapi.com/products')

    let data=await myFetch.json()
    console.log(data);

    data.forEach((e)=>{
        let myH3=document.createElement("h1")
        myH3.innerHTML=e.title
        main.append(myH3)
       

        let myImg=document.createElement("img")
        myImg.src=e.image
      

        let myPrice=document.createElement("h2")
        myPrice.innerHTML=`price :${e.price}`
        

        let myRate=document.createElement("h3")
        myRate.innerHTML=`Rating ${e.rating.rate} | Count:${e.rating.count}`

        let myBtn=document.createElement("button")
        myBtn.innerHTML="add to cart"

        let myDiv=document.createElement("div")

        main.append(myImg,myH3,myPrice,myRate,myBtn)
        main.append(myDiv)
       
       })
}
anyName()