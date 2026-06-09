// Create a function that receives unlimited numbers and returns their sum using the Rest Operator. 

function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(sum(5,8,9,12,55,48,53,2,50))