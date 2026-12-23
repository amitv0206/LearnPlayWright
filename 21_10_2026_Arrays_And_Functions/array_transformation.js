
//Array Transformation (Map And Filter)

//every Vs Some

//Every => All must pass
console.log([80,81,96].every(s =>s>78)); //Every, returns True 
console.log([45,62,78,98,85].every(s=>s>65));  

//Some => At least one should be True then returns True or returns False

console.log([80,81,96].some(s =>s>78)); 
console.log([45,62,42,10,54].some(s=>s>65));

