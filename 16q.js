//Create a function that receives unlimited numbers and returns the largest number. 

function maxNumber(...numbers) {
  return Math.max(...numbers);
}

console.log(maxNumber(5,8,9,7,6,14));