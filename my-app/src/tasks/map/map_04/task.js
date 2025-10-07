/*Преврати массив чисел в массив объектов, где каждый объект содержит:

original — исходное число

squared — квадрат числа */
const numbers = [2, 3, 4, 5];
const result = numbers.map((number) => ({
  original: number,
  squared: number ** 2,
}));
console.log(result);
