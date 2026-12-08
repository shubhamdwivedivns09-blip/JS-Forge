function multiplyby5(num){
    return num*5
}
multiplyby5.power=2
console.log(multiplyby5(5));
console.log(multiplyby5.power);
console.log(multiplyby5.prototype);


function createUser(username,score){
    this.username=username
    this.score=score
}
createUser.prototype.increment= function(){
    this.score++
}

createUser.prototype.Printme=function(){
    console.log(`Score is ${this.score}`);
    
}
const chai = new createUser("chai",50)
const tea = new createUser("tea",60)

chai.Printme()