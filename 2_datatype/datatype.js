console.log("datatype in javascript");

let num1=10;
console.log("number1 is",num1);

let num2=20.5;
console.log("number2 is ",num2);

let num4=Number.parseInt(40.7);
console.log(num4); //40

let num5=Number.parseInt("50");
console.log(num5);//50
console.log(typeof num5); //number

let num6=Number.parseInt("abcd");
console.log(num6);//NaN
console.log(typeof num6);

let a=Number.parseInt("20ab");
console.log(a);//20

let b=Number.parseInt("ab20");
console.log(b);//NaN





//typeof
console.log(typeof num1);//number
console.log(typeof num2);//number

//!--boolean

let isPlayer=true;
console.log(isPlayer);

//typeof
console.log(typeof isPlayer);

//!--string
let str1="good morning everyone";
console.log(str1);
console.log(typeof str1);

let str2='Good evening everyone';
console.log(str2);
console.log(typeof str2);

let str3=`Good night everyone`;
console.log(str3);
console.log(typeof str3);

//!--undefined

let salary;
console.log(salary);
console.log(typeof salary);

//!--null
let id =null;
console.log(id);
console.log(typeof id);


//!--bigint
let num3=BigInt(2)
console.log(num3);
console.log(typeof num3);
