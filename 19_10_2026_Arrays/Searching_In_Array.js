
let nums = [10,40,50,55];

let result = nums.find(temp => temp >35); //returs first occurance of the element
console.log(result);

//Find Index
let index = nums.findIndex(n => n >38);
console.log(index);

//find last element from array

let last = nums.findLast(p => p>38);
console.log(last);

//find last index
let lst = nums.findLastIndex(q => q>38);
console.log(lst);

//============================================

//Filter method

let scores = [45,80,69,86,55,72,96];

let grades = scores.map(i => i> 70 ? "Pass" : "Fail"); ;
console.log(grades);
console.log(grades.length);

let passing = scores.filter(s => s >=70);
console.log(passing);
console.log(passing.length);