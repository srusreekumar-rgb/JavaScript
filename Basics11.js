//ENCAPSULATION
class Bank
{
   #balance
   constructor(balance)
   {
    this.#balance=balance
   }
   display()
   {
    console.log("My bank balance is: " +this.#balance)
   }
}
/*class Loan extends Bank
{
 display()
   {
    console.log("My loan balance is: " +super.#balance)
   }
}*/
let bank=new Bank(10000)
bank.display()
//let loan=new Loan(10000)
//loan.display()
