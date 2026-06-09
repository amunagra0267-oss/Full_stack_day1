//Create a function with a default parameter: createUser(name, role="Student")

function createUser(name, role = "Student") {
  return { name, role };
}

console.log(createUser());