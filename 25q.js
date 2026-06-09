/*Given the student object: 
const student = { 
name: "Ram", 
marks: [80, 90, 70, 85] 
}; 
Using Destructuring, Arrow Functions, Rest/Spread, and Template Literals, calculate the 
total marks and average, then print: 
None
Student: Ram 
Total: 325
*/

const student = {
  name: "Ram",
  marks: [80, 90, 70, 85]
};


const { name, marks } = student;


const total = marks.reduce((sum, mark) => sum + mark, 0);


const average = total / marks.length;


console.log(`Student: ${name}`);
console.log(`Total: ${total}`);
console.log(`Average: ${average}`);