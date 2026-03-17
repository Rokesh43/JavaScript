let player1Dice1Result=document.querySelector(".player1>.dice1>h1")
let player1Dice1=document.querySelector(".player1 > .dice1 >button")
let player1Dice2Result=document.querySelector(".player1 > .dice2 >h1")
let player1Dice2=document.querySelector(".player1 > .dice2 > button")
let Player1Total =document.querySelector(".player1 >.total>h1")


let player1Dice1Value=null
let player1Dice2Value=null
let player1TotalValue=null

player1Dice1.addEventListener("click",()=>{
    player1Dice1Value=Math.ceil(Math.random()*6)

    player1Dice1Result.innerHTML=player1Dice1Value
    player1Dice2.disabled=false
    player1Dice1.disabled=true
    
})

player1Dice2.addEventListener("click",()=>{
    player1Dice2Value=Math.ceil(Math.random()*6)

    player1Dice2Result.innerHTML=player1Dice2Value

    player1TotalValue=player1Dice1Value+player1Dice2Value


    Player1Total.innerHTML=`<h1>Total :${player1TotalValue}</h1>`

})




let player2Dice1Result=document.querySelector(".player2>.dice1>h1")
let player2Dice1=document.querySelector(".player2>.dice1>button")

let player2Dice2Result=document.querySelector(".player2>.dice2>h1")
let player2Dice2=document.querySelector(".player2>.dice2>button")

let player2Total=document.querySelector(".player2>.total>h1")


 let player2Dice1Vlaue=null
 let player2Dice2Value=null
let player2TotalValue=null
player2Dice1.addEventListener("click",()=>{
    player2Dice1Vlaue=Math.ceil(Math.random()*6)
    player2Dice1Result.innerHTML=player2Dice1Vlaue

    player2Dice2.disabled=false
    player2Dice1.disabled=true
})

player2Dice2.addEventListener("click",()=>{
    player2Dice2Value=Math.ceil(Math.random()*6)
    player2Dice2Result.innerHTML=player2Dice2Value

    player2TotalValue=player2Dice1Vlaue+player2Dice2Value

    player2Total.innerHTML=`<h1>Total :${player2TotalValue}</h1>`






})








