// Use reduce() to calculate the total age of all users.

const users = [
  { name: "Ram", age: 25 },
  { name: "Mohan", age: 30 },
  { name: "Amit", age: 22 }
];

const totalAge = users.reduce((sum, user) => sum + user.age, 0);

console.log("Total Age:", totalAge);