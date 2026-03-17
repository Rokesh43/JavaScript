 console.log(window);
        

//target for tag name
let allh1=document.getElementsByTagName("h1");
console.log(allh1[0]);
console.log(allh1[1]);

let alla=document.getElementsByTagName("a");
console.log(alla[0]);
console.log(alla[1]);

let allb=document.getElementsByTagName("button");
console.log(allb[0]);
console.log(allb[1]);

//target for class name
let allClass=document.getElementsByClassName("class1");
console.log(allClass);

let allClass2=document.getElementsByClassName("class2");
console.log(allClass2);

//target for input name
let allName=document.getElementsByName("gender");
console.log(allName);

console.log(allName[0]);

//target for id name
let allId=document.getElementById("btn");
console.log(allId);


//target for all selector
let allCss=document.querySelectorAll("h1");   //tag ame
console.log(allCss);

let allCss2=document.querySelectorAll(".class1");  //class name
console.log(allCss2);

let allCss3=document.querySelectorAll('input[name="gender"]');  //attributes name
console.log(allCss3);

//target for single element

let oneCss=document.querySelector("h1"); //tagname
console.log(oneCss);

let oneCss1=document.querySelector(".class2")
console.log(oneCss1);









