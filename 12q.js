// Rename course to technology while destructuring. 

const student = { 
  name: "Ram", 
  age: 25, 
  course: "MERN" 
};

const { name, age, course } = student;

const { course: technology } = student;

console.log(technology);
