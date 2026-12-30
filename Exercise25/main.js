// Spread operator
let fruits = ["apple","Banaana","cherry"];

console.log(fruits)

let anotherFruits = [...fruits,"mango","Babaya"];
console.log(anotherFruits)

// Rest operator

let sum = (...numbers)=>{

return numbers.reduce((number,total)=>{

  return total *number;
},1)

  

}
console.log(sum(1,2,3,4,5))