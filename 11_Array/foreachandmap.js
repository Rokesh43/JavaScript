//difference of for each and map

let ipl=["mi","csk","kkr","rcb","rr","gt","kx1","lsg","srh","dc"];

let foreach=ipl.forEach((e)=>{
   return 500; 
})

console.log(foreach);//500


let maps=ipl.map((e)=>{
    return e;
})

console.log(maps);//['mi', 'csk', 'kkr', 'rcb', 'rr', 'gt', 'kx1', 'lsg', 'srh', 'dc']

//filter method

let resultFliter=ipl.filter((e)=>{
    if (e.includes("k")) {
        return e
    }

})
console.log(resultFliter);

//find

let resultFind=ipl.find((e)=>{
    if (e.includes("k")) {
        return e
    }

})
console.log(resultFind);



