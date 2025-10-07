//Оставить строки, которые содержат хотя бы одно слово длиной больше 3 символов и начинаются с гласной буквы
const phrases = [
  "apple pie",
  "is fun",
  "a cat",
  "orange",
  "go home",
  "umbrella over head",
];
const result = phrases.filter(phrase => (phrase.includes('a') || phrase.includes('e') || phrase.includes('i') || phrase.includes('o') || phrase.includes('u')) && phrase.length > 3);
console.log(result);
