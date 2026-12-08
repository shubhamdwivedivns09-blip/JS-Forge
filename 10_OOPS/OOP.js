const user = {
    username : "Shubham",
    loginCount : 8,
    signedIn : true,

    getUserdetails : function(){
        //console.log("Got User Details from database");
        //console.log(`Username: ${this.username}`);
        console.log(this);
        
        
    }
}
console.log(user.username);
console.log(user.getUserdetails());
console.log(this);

function User(username , loginCount , isLoggedin){
    this.username=username;
    this.loginCount=loginCount;
    this.isLoggedin=isLoggedin;
   // return this
}

const UserOne = new User("SHubham" , 5,true)
const UserTwo = new User("Shivian" , 5,true)
console.log(UserOne);
console.log(UserTwo);

