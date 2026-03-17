let myDiv=document.querySelector("div")

let myH1=document.createElement("h1")

myH1.innerHTML="i am from js h1"

let myA=document.createElement("a");
myA.innerHTML="i am from anchor tag"


let myInput=document.createElement("input")
myInput.type="text"
myInput.name="name"
myInput.placeholder="enter the name"

// myDiv.appendChild(myH1)
// myDiv.appendChild(myA)
// myDiv.appendChild(myInput)

// myDiv.append(myH1,myA,myInput)

myDiv.prepend(myH1,myA,myInput)

myDiv.innerHTML+="<h1>i am from inner html</h1>"

//create section
let mySection=document.querySelector("section")

let mysecH1=document.createElement("h1")
mysecH1.innerHTML="i am section h1"

let mysecP=document.createElement("p")
mysecP.innerHTML="i am section paragraph"

let mysecButton=document.createElement("button")
mysecButton.innerHTML="submit"

mySection.append(mysecH1,mysecP,mysecButton)

// create footer
let myFooter=document.querySelector("footer")

myFooter.innerHTML +="<h1>i am footer h1</h1> <p>i am footer paragrap</p> <button>submit</button>"