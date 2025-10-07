/* Массив чисел.
Нужно вернуть новый массив строк:

если число чётное → "even"

если число нечётное → "odd"*/

const numbers = [1, 2, 3, 4, 5, 6];
const result = numbers.map(number => ({
    even : number % 2 == 0 ,
    number: number,
    odd : number % 2 !== 0,
}));
console.log(result);
