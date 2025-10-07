//Оставить только объекты, у которых score больше среднего, и имя начинается с гласной буквы
const students = [
  { name: "Анна", score: 90 },
  { name: "Иван", score: 65 },
  { name: "Олег", score: 75 },
  { name: "Катя", score: 85 }
];

const average = students.reduce((sum, student) =>  sum + student.score, 0) / students.length;
const result = students.filter((student => student.score > average))
console.log(result)