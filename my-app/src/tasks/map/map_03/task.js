/*Преобразуй массив строк в массив объектов, где у каждого объекта:
свойство word — само слово,
свойство length — длина этого слова. */
const words = ["javascript", "filter", "map", "reduce"];
const result = words.map(word => ({
    word: word,
    length: word.length,
}));
console.log(result);
