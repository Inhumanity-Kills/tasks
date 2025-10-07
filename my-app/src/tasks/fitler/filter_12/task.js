//Оставить только строки, которые содержат хотя бы одну цифру и хотя бы одну букву.
const strings = [
  "hello123",
  "world",
  "42",
  "js2025",
  "filter",
  "99bottles"
];

const result = strings.filter(string => /[0-9]/.test(string) && /[a-z]/.test(string));
console.log(result);
// / ... / — это границы регулярного выражения.