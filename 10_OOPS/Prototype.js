let myname ="SHubham    "
console.log(myname.truelength);



let myHeros = ["thor" , "spiderman"]


let heroPower = { 
    thor : "hammer",
    spiderman: "Sling",
    getSpiderPower: function(){
        console.log(`Spidy Power is ${this.spiderman}`);
        
    }
}

Object.prototype.shubham=function(){
    console.log(`Shubham is Present in all Object`);
}


Array.prototype.heyshubham=function(){
    console.log(`Shubham says hello`);
}
// heroPower.shubham()
// myHeros.shubham()

myHeros.heyshubham();
// heroPower.heyshubham();   // Why does this error occur?  =>> An array can access methods from Object.prototype, but an ordinary object cannot access methods from Array.prototype through its normal prototype chain.



const User = {
    name : "shubham",
    email : "shubham@gmail.com"
}
const teacher={
    makevdo :true
}

const teachingsupport= {
    isAvailable : false
}
const TAsupport ={
    makeAssignment:"JSAssignment",
    fulltime : true,
    __proto__: teachingsupport
}
//old 
teacher.__proto__=User

// Modern Syntax
Object.setPrototypeOf(teacher, User);
Object.setPrototypeOf(teachingsupport, teacher);
Object.setPrototypeOf(TAsupport, teachingsupport);


let anotherUsername = "ChaiAurCode     ";

String.prototype.trueLength = function() {
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
};

anotherUsername.trueLength();

"shubham.   ".trueLength();