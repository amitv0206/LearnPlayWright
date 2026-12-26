

function funtionHoisting()
{
    console.log(greeting);
    var greeting ="Hello";                        //var executes 
    console.log(greeting);

}
funtionHoisting();

//==========================================================

function getStatusCode()
{
    console.log(code);
    var code = "200";
    console.log(code);
}
getStatusCode();

//==========================================================
var a = "Amit";

if(true)
{
    console.log(a);
    var a= "Amar";
    console.log(a);
}

//=============================================================

var n1 = "Amit";
var n1="Amar";
var n1="Sandip";

console.log(n1);

//=============================================================