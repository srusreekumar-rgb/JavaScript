//Three diff way of defining a function

function add(a,b) //function has name here
{
    return a+b
}
let sum=add(2,3)
console.log(sum)

//Anonymous methods

let sumofintegers=function(c,d) //function does not have name here
{
    return c+d
}
console.log(sumofintegers(2,3))

//Arrow functions

let sumofnumbers=(c,d)=>c+d  //keyword function is not there
console.log(sumofnumbers(2,3))
