/* Дан массив фраз.
Нужно вернуть массив с количеством слов в каждой фразе.*/

const phrases = ["Hello world", "I love JS", "Map is cool"];
const result = phrases.map(phrase => phrase.split(" ").length);
console.log(result);