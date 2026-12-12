

//For iteration in Array, we take help of different loops

let tests = ["login","checkout","search"];

for (let index =0; index < tests.length;index++)
{
    const ele = tests[index];
    console.log(ele);
}

console.log("-------------------------------");

for(let test of tests)
{
    console.log(test);            //of operator is used instead of for loop
}