// Create a calculator function where the operation defaults to "add". 

function calculator(a, b, operation = "add") {
  if (operation === "add") 
    return a + b;
}

console.log(calculator(2,5));