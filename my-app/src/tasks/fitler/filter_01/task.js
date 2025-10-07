// Оставить строки, которые содержат букву "а" и длина > 3 символов.
const words = ["кот", "арбуз", "банан", "вишня", "слива"];
const result = words.filter(word => word.includes('а') && word.length > 3)
console.log(result)