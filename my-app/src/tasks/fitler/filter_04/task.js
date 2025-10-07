//Оставить объекты с {active: true} и возрастом больше 30
const users = [
  { name: "Иван", age: 28, active: true },
  { name: "Анна", age: 35, active: true },
  { name: "Олег", age: 40, active: false },
  { name: "Мария", age: 32, active: true }
];

const result = users.filter(user => user.active === true && user.age > 30);
console.log(result);