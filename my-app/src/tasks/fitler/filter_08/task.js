//Оставить уникальные элементы массива (которые встречаются только один раз)
const words = ["кот", "слон", "кот", "тигр", "слон", "лев"];
const result = words.filter((element,index, array) => array.indexOf(element) === array.lastIndexOf(element));
console.log(result);
