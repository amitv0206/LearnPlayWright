
const greet = (name) => {
               return `Hello, ${name}`;
}

console.log(greet("Amit"));
//===================================

function multi(a)
{
    return a*2;
}

const multi1 = a => a*2;

console.log(multi(3));
console.log(multi1(6));

//===========================================================

const res = (score) => {

    if(score >70)
        return "Pass"
    else
        return "Fail";
}
console.log(res(78));
console.log(res(45));

//==========================================================================

const stausValidator = status => {

    if(status >=200 && status <=300)
    {
        console.log("Request is fine");
    }
    else{

        console.log("Bad Request");
    }

}

const stValidator = function(status)
{
    if(status >=200 && status <=300)
    {
        console.log("Request is fine");
    }
    else{

        console.log("Bad Request");
    }
}

function staValidator(status)
{
    if(status >=200 && status <=300)
    {
        console.log("Request is fine");
    }
    else{

        console.log("Bad Request");
    }
}

stValidator(400);
stValidator(213);
stausValidator(255);
stausValidator(501);
staValidator(600);
staValidator(269);

//==========================================================================
