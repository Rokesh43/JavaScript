let obj1={
    name:"Ajith",
    nickname:"thala",
    greet:function(){
        console.log(`Good Evening from ${this.name}`);
        
    },

    aim(){
        console.log(`To win champioship of racing`);
        
    }
}

obj1.greet()
obj1.aim()


let obj2={
    name:"Vijay",
    nickname:"Thalapathy",
    greet:function(){
        console.log(`Good moring from ${this.name}`);
        
    },
    aim(){
        console.log('chief Minister');
        
    }
}

// function Actor(x,y){
//     this.name=x,
//     this.nickname=y
//     this.greet=function(){
//         console.log(`good evening from ${this.name}`);
        
//     },
//     this.aim=function(){
//         console.log('became cheif minister of Tamilnadu');
        
//     }
// }

// let obj3=new Actor("Vijay","Thalapathy")
// obj3.greet()
// obj3.aim()


class Actor{
    constructor(x,y){
        this.name=x
        this.nickname=y
    }

    greet(){
        console.log(`good evenoing from ${this.name}`);
    }
    aim(){
        console.log(`to marry mrunal thakkur`);
    }
}

let obj4=new Actor("Dhanush","Mr.D")
obj4.greet()
obj4.aim()