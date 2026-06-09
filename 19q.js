//Copy an object and update only the email property. 

const user = {
  name: "Ram",
  email: "ram@gmail.com",
  age: 25
};


const updatedUser = {
  ...user,
  email: "ram123@gmail.com"
};

console.log("Original User:", user);
console.log("Updated User:", updatedUser);