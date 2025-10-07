//Сделай каждое слово в массиве заглавными буквами.
const words = ["apple", "banana", "cherry", "grape"];
const result = words.map(word => word[0].toUpperCase() + word.slice(1));
console.log(result);