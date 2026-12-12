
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