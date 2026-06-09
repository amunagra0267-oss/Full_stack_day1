//Create a function that receives a user's name and age and returns: "Hello Ram, you are 25 years old." using template literals. 

const greetUser = (name, age) => {
  return `Hello ${name}, you are ${age} years old.`;
};


console.log(greetUser("Ram", 25));