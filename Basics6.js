//person is the object
let person=
{
    firstname:'Tim',
    lastname:'Joe',
    age:'24',
    fullname:function() //defines a method named fullname inside the person object
    {
        return this.firstname + " " + this.lastname;
        //console.log(this.firstname+ " " +this.lastname) //this refers to the object that called the function i.e person
    }
}
console.log(person.fullname()) //undefined becoz function does not have a return statement
console.log(person.lastname)
console.log(person.firstname)
//Fname,Lname and age are the properties of object person
console.log(person['lastname']) //Diff way of printing lastname

person.firstname="TimDane" //Make a change to firstname
console.log(person.firstname)

person.gender="Male" //adding a new property to object person
console.log(person)
delete person.gender
console.log(person)
console.log('gender' in person) //checking whether there is gender in person
console.log('age' in person) //checking whether age is there in person

for(let key in person) //to print all elements
{
    console.log(person[key])
}


