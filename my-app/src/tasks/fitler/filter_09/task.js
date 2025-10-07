//Оставить числа, которые кратны 5
const numbers = [5, 10, 12, 20, 22, 25, 30];
const result = numbers.filter(number => number % 5 === 0);
console.log(result);