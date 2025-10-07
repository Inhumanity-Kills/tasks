//Оставить строки, которые начинаются на букву "в" и заканчиваются на "я"
const words = ["вишня", "банан", "вода", "ягода", "вишняя"];
const result = words.filter(word => word.startsWith('в') && word.endsWith('я'));
console.log(result);