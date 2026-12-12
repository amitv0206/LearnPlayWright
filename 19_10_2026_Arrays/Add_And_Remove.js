// =================

let ar1 = [10, 20, 30];
console.log(ar1);

ar1.push(40);
ar1.push(50, 60);
console.log(ar1);

console.log(ar1.length);

ar1.pop();
console.log(ar1);

console.log(ar1.length);

//======================================================
let num = [1, 2, 3];

console.log(num);

num.push(4);
console.log(num);

num.pop();
console.log(num);

num.push(5, 6);
console.log(num);

num.unshift(0);        //pushesh the element at the start of the array
console.log(num);

num.shift();              //Removes the first elelemt of the array
console.log(num);

num.splice(2, 1);   //removes the element from the array at index 2 
console.log(num);

num.splice(1,0,99);
console.log(num);

num.splice(1,2,98,97);
console.log(num);

//====================================
let brw = ["chrome", "firefox", "safari", "IE", "Webkit"];

console.log(brw);
brw.pop();
console.log(brw);

let rem = brw.shift();
console.log(`${rem} is removed from the array`);
console.log(brw);

//=================================

let brws = ["chrome", "firefox", "safari", "IE", "Webkit"];

console.log(`Before Delete :- ${brws}`);

brws.pop();
console.log(brws);

brws.shift();
console.log(brws);

for (let i = 0; i < brws.length; i++) {
    console.log(brws[i]);

    if (brws[i] == "IE")
        console.log(`${brws[i]} does not support Automation`);

}

