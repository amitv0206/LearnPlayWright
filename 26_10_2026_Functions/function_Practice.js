
function add(a,b,c)
{
    return a+b+c;
}
let ar = [10,35,78,85]
console.log(add(...ar));

//========================================

function hasError(...codes){

    return codes.some(c=>c>=200)
}
let resCodes = [199,605,780,450,650];
let reCodes = [45,199,85,52];
console.log(hasError(...reCodes));
console.log(hasError(...resCodes));

//===============================================

function errorStatus(code)
{
    if(code >=200 && code <=300)
        return "Success";
    else if (code >300 && code<=400)
        return "Error";
    else if(code >400 && code<=500)
        return "Bad Request";
    else
        return "Unknown"
}

console.log(errorStatus(205));
console.log(errorStatus(325));
console.log(errorStatus(410));
console.log(errorStatus(515));
console.log(errorStatus(700));
console.log(errorStatus(915));

//==========================================================
