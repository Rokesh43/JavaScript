let myInput=document.querySelector("input")
let myBtn=document.querySelector("button")
let myDiv=document.querySelector("#output")



myBtn.addEventListener("click",async()=>{
    myDiv.innerHTML=""
    let myKey="ba3b6d622ab0ab765c9d898d6e6ee6ca"
    let myFetch =await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${myInput.value}&appid=${myKey}`)

    console.log(myFetch);

    let data=await myFetch.json()
    console.log(data);

    let myH3=document.createElement("h3")
    myH3.innerHTML=`City name:${data.name}`

    let myTemp=document.createElement("h3")
    myTemp.innerHTML=`Temperature : ${Math.floor(data.main.temp-273)}°C`

    let myWeather=document.createElement("h3")
    myWeather.innerHTML=`Climate : ${data.weather[0].main}`

    let myWind=document.createElement("h3")
    myWind.innerHTML=`Wind speed : ${data.wind.speed}Km/hr`

    myDiv.append(myH3,myTemp,myWeather,myWind)
    
    
})



