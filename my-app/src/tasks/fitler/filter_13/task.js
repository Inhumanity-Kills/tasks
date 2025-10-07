/* Оставить только те строки, которые:

Не пустые,

Не содержат пробелов в начале и конце,

И длина строки — чётное число. */
const strings = ["  hello ", "test", "wow ", "  code", "ok", "", "even"];
const result = strings.filter(string => string.trim() && (string.trim().length % 2 === 0));
console.log(result);
