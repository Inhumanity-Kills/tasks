// Оставить только числа, которые делятся на 3 или на 5
const numbers = [1, 3, 5, 7, 9, 10, 12, 14, 15];
const result = numbers.filter(number => number % 3 === 0 || number % 5 === 0);
console.log(result);