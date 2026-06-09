/*Use map() and an arrow function to return only names from the given array: 
JavaScript
const users = [ 
{ name: "Ram", age: 25 }, 
{ name: "Mohan", age: 30 }, 
{ name: "Amit", age: 22 } 
]; 
*/

const users = [
  { name: "Ram", age: 25 },
  { name: "Mohan", age: 30 },
  { name: "Amit", age: 22 }
];

const names = users.map(user => user.name);

console.log(names);