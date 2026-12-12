//executes the code block atleast one

let retry =0;

do{
    console.log("Executing the code");
    console.log("Retrying  :- " , retry);
    retry++;
}while(retry <3)

    //=======================================================

//Diff bet Do-While And While Loop

let a =10;
while(a<10)
{
    console.log(a);
    a++;

}

let b=10;
do
{
    console.log(b);
b++;
}while(b<10);

//=========================================================

let count=0;
for(let i=5;i<5;i++){

    count++;
}
console.log(count);