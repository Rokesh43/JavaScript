let str="i am from room"

let str2=new String("i am also string")

console.log(str.toUpperCase());

console.log(str2.toUpperCase());

let str3=`I AM UPPER CASE`

console.log(str3);
console.log(str3.toLowerCase());

let str4="       I am string lot of empty spaces         "
console.log(str4.length);

console.log(str4.trimStart().length);
console.log(str4.trimEnd().length);
console.log(str4.trim().length);

let str5="i am string searching methods"
console.log(str5.indexOf('a'));

console.log(str5.indexOf('o'));//26
console.log(str5.indexOf('o'));//26

console.log(str5.indexOf('m'));//3
console.log(str5.lastIndexOf('m'));//22

console.log(str5.indexOf('s'));//5
console.log(str5.lastIndexOf('s'));//28
console.log(str5.indexOf('s',6));//12
console.log(str5.lastIndexOf('s',27));//12

console.log(str5.indexOf("z"));//-1

console.log(str5.startsWith("i am s"));
console.log(str5.endsWith('ods'));
console.log(str5.includes("searching"));

let str6="i am used to get part of the string"

console.log(str6[2]);//a
console.log(str6.charAt(2));//a
console.log(str6.slice(5,9));//used
console.log(str6.slice(17,22));//part
console.log(str6.slice(22,17));//empty   order is important

console.log(str6.substring(17,22));//part
console.log(str6.substring(9,5));//used   order is not important

console.log(str6.slice(-3,-1));//in
console.log(str6.substring(-3,-1));//empty

console.log(str5.concat(str6));

console.log(str6.split(" "));


let str7="i am string";
console.log(str7.split(" "));

console.log(str7.replace("a","z"));


console.log(str7.replaceAll("i","a"));






