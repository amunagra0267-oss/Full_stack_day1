//Use filter() to get users whose age is greater than 24. 


const users = [
  { name: "Ram", age: 25 },
  { name: "Mohan", age: 30 },
  { name: "Amit", age: 22 }
];

const greaterage = users.filter(user => user.age > 24);

console.log(greaterage);