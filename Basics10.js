//POLYMORPHISM
//FUNCTION Overriding

//same method name in 2 diff classes. 1st display() and second display() output is diff

class Calculation
{
    display()
    {
        let a=10
        let b=10
        console.log("Sum of two numbers " +(a+b))
    }
}
class Addition extends Calculation
{
    display()
    {
        let a=15
        let b=20
        let c=25
        console.log("Sum of numbers " +(a+b+c))
    }
}
class Multiplication extends Calculation
{
    display()
    {
        let a=10
        let b=20
        console.log("Product of the number = " +(a*b))
    }
}
let cal=new Calculation()
cal.display()
let add=new Addition()
add.display()
let mul=new Multiplication()
mul.display()
