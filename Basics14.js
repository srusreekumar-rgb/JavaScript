//THIS AND SUPER KEYWORD
class Student
{
    constructor(name,marks)
    {
         this.name=name
         this.marks=marks
    }
    display()
    {
        console.log("Student name = "+this.name)
        console.log("Marks = "+this.marks)

    }
}
class Tom extends Student
{
    constructor(name,marks)
    {
         super(name,marks)
         
    }
    display()
    {
        //console.log("Student name = "+super.name)
        //console.log("Marks = "+super.marks)
        super.display();
    }
}
let stud=new Student("Sruthi", 67)
stud.display()
let obj=new Tom("Tom",87)
obj.display()
