
//Classes
module.exports=class Person
{
    age=25
    get location()
    {
        return 'canada'
    }
    constructor(firstname,lastname)
    {
        this.firstname=firstname
        this.lastname=lastname
    }
    fullname()
    {
        console.log(this.firstname + " " +this.lastname)
    }
}
/*let person=new Person()
console.log(person.age);
console.log(person.location);
let person1=new Person("Tim","Joseph")
//console.log(person1.fullname())
person1.fullname()
let person2=new Person("Chris", "Jones")
//console.log(person2.fullname())
person2.fullname() */