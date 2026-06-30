//ABSTARCTION
class Vehicle
{
    numberofwheels()
    {

    }
}
class Car extends Vehicle
{
    numberofwheels()
    {
        console.log("Car has 4 wheels")
    }

}
//vehicle is the abstract class
let v=new Vehicle();
v.numberofwheels();
let c=new Car();
c.numberofwheels();
