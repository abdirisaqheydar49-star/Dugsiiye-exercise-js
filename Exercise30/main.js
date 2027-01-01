// call back

function operator(a,b,callback){

    return callback(a,b)
}

function add(a,b){

    return a+b
}
function substract(a,b){

    return a-b
}
function multiplay(a,b){

    return a*b
}
function devied(a,b){

    return a/b
}


console.log("this is addition",operator(200,80,add))
console.log("this is substraction",operator(200,80,substract))
console.log("this is multiplicatin",operator(200,80,multiplay))
console.log("this is devision",operator(200,80,devied))

