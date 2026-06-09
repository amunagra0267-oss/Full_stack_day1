/*11. Create an object and destructure all properties: 
JavaScript
const student = { 
name: "Ram", 
age: 25, 
course: "MERN" 
}; 
 */

const student = { 
  name: "Ram", 
  age: 25, 
  course: "MERN" 
};

const { name, age, course } = student;

console.log(student);