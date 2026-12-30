function  callculateArea(width, height=width){

  return width*height;

  
}

let width = Number(prompt("Enter The width:"));
let height = Number(prompt("Enter The height:"));

let Area = callculateArea(width,height)
console.log(Area)