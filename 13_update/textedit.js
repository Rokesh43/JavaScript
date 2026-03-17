// let myHead1=document.querySelectorAll("h1")[0]

// console.log(myHead1);

// console.log(myHead1.innerHTML);

// console.log(myHead1.innerText);

// console.log(myHead1.textContent);


let myDiv=document.querySelectorAll("div")[0]

console.log(myDiv);
console.log(myDiv.innerHTML);//elements,text,space

console.log(myDiv.textContent);//text,space

console.log(myDiv.innerText);//text


let myHead1=document.querySelectorAll("h1")[0]// update for h1[0]

myHead1.innerHTML="I am update content"

let myHead2=document.querySelectorAll("h1")[1] //update for h1[1]

myHead2.innerHTML="I am upadte content h1"


let a1=document.querySelectorAll("a")[0]//update for anchor tag[0]
a1.innerHTML="upadte anchor tag"


let title=document.querySelector("title")//update for title
console.log(title);



setInterval(()=>{
    if (title.innerHTML=="update") {
        title.innerHTML="update Content"
    }
    else{
        title.innerHTML="update";
    }
},2000)