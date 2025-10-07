//Оставить только строки с более чем одним словом (слова разделены пробелом)
const phrases = ["Hello", "Good morning", "JS", "I love coding"];
const result = phrases.filter(phrase => phrase.split(" ").length > 1);
console.log(result);