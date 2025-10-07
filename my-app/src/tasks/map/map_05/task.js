/*У тебя массив строк.
Нужно вернуть новый массив объектов, где у каждого объекта:

word — само слово

length — длина слова

firstLetter — первая буква слова */

const words = ["apple", "banana", "cherry"];
const result = words.map(word => ({
    word : word,
    length : word.length,
    firstLetter : word[0]
}));
console.log(result);
