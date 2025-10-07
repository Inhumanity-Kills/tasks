/*Нужно вернуть новый массив, где у каждого объекта добавлено свойство age, которое равно текущему году минус birthYear. */
const users = [
  { name: "Анна", birthYear: 1995 },
  { name: "Иван", birthYear: 2000 },
  { name: "Олег", birthYear: 1988 }
];
const result = users.map(user => ({
    ...user,
    age : 2025 - user.birthYear
}));
console.log(result);

