const outerFunction = ()=>{
let count = 9; 
const innerFunction = ()=>{
    count++
    console.log(count)
}
return innerFunction;
}

const inner = outerFunction();
inner()