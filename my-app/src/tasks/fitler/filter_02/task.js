// Оставить только числа, которые положительные и чётные.
const numbers = [-5, 0, 3, 4, 6, -2, 12];
const result = numbers.filter(number => number > 0 && number % 2 === 0)
console.log(result)