/*Merge two arrays using the Spread Operator: 
JavaScript
const frontend = ["HTML", "CSS"]; 
const backend = ["Node", "Express"];
*/


const frontend = ["HTML", "CSS"];
const backend = ["Node", "Express"];


const fullStack = [...frontend, ...backend];

console.log("Merged Array:", fullStack);