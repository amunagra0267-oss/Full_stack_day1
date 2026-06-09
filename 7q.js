//Create an arrow function that finds the maximum of three numbers.

const check=()=>{
let a=5;
let b=6;
let c=9;

if(a>b && b>c){
    return   "a";
}

else if (b>a && a>c) {
    
    return "b";

} else  {
    
    return "c";
}


};

console.log(check());