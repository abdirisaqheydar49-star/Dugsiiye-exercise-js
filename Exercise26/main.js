// Synchronise
function Synchronise(){

    alert("you are good man");
}

console.log("i  can excute you")

Synchronise()

console.log("i can't excute becouse i am synchronous so my rule is a first in first out");


// Asynchronous lesson us setTimeout
//setTimeout function


function displayUsers(){

 console.log("i am first")
}

console.log("I am Second")
setTimeout(()=>{

    console.log(displayUsers());
},3000)

console.log("i am third");




