

//Anonymous Function : Fun without Name

function ip(name1)
{
    return `Hi, ${name1}`;
}

const Fn = function (name){

    return `Hello, ${name}`;
}

let out = Fn("Amit");
console.log(out);
console.log(Fn("Rajan"));
console.log(Fn("Sumit"));
console.log(ip("Andy"));
console.log(ip("Aru"));