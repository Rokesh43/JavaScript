// let obj={
//     name:"Rokesh",
//     email:"rokeshp2003@gmail.com",
//     mobile:98765432210,
//     graduate:true,
//     method:function (){
//         console.log("I am method");
        
//     }
// }

// obj.method()

// function abc(){
//     console.log(`I am function`);
    
// }
// abc()

// console.log(obj);
// console.log(obj.email);
// console.log(obj.mobile);


//This keyword

// console.log(this); //window object or global object

// function abc(){
//     console.log(this);
    
// }
// abc()

// let myObj={
//     name:"Rokesh",
//     mobile:9876543211,
//     xyz:function(){
//         console.log(this);
        
//     }
// }
// myObj.xyz()

// let obj1={
//     name:`ms dhoni`,
//     team:function(){
//         console.log(`Play in CSK `+this.name);
        

//     }
// }

// let obj2={
//     name:`Virat`,
//     team:function(){
//         console.log(`Play in RCB `+this.name);
        

//     }
// }


// let obj3={
//     name:`Rohit`,

//     team:function(){
//         console.log(`Play in MI `+this.name);
        

//     }
// }

// obj1.team()
// obj2.team()
// obj3.team()


let obj1={
    name:"Vijay",
    age:55,
    ad:"cococola",
    greet:function(){
        console.log('good morning '+this.name);
        
    }
}

let obj2={
    name:`Ajith`,
    age:58,
    ad:"campa",
   
}

let obj3={
    name:'surya',
    age:52,
    ad:"sunrise",
    
}

function abc(){
    console.log(this.ad);
    
}



abc.call(obj1)
abc.call(obj2)
abc.call(obj3)

obj1.greet()
obj1.greet.call(obj2)
obj1.greet.call(obj3)


