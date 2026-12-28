let numbers = [1, 2, 3, 4, 5];

let mult = numbers.reduce((total, num) => {
    return total * num;
}, 1);

console.log(mult); // 15