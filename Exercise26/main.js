// Synchronise
function Synchronise(){

    alert("you are good man");
}

console.log("i  can excute you")

Synchronise()

console.log("i can't excute becouse i am synchronous so my rule is a first in first out");


// Asynchronous lesson us setTimeout
//setTimeout function


function displayUsers(callback){

  
setTimeout(()=>{

    console.log("i am first")
    
},2000)
}



  


console.log("I am Second")


console.log("i am third");




