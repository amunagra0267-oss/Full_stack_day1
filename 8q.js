/*Given an array: 
const nums = [10, 20, 30, 40, 50]; 
Use destructuring to get first, second and remaining values. 

*/

const nums = [10, 20, 30, 40, 50];


const [first, second, ...remaining] = nums;

console.log("First:", first);       
console.log("Second:", second);     
console.log("Remaining:", remaining); 
