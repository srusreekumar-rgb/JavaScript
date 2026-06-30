//PROMISES
//promise is a pre defined class
const mypromise=Promise.resolve("Hello! Welcome to Obsqura")// resolve is object of promise class
mypromise.then(message=>
{
 console.log(message)
})
Promise.reject("Something went wrong!")
.catch(error=>
    console.log("Error - " +error)
)
function fetchdata()
{
 return new Promise((resolve, reject) => 
    {
       setTimeout(()=>
       {
        resolve(" Data received") //then method will work
        reject("Data not received")  //catch method will work

       },1000);

 })
}
fetchdata()
.then(data=>console.log(data))
.catch(error=>console.log(error))


const promise=Promise.resolve("Data fetched")
promise.then(result=>
{
    console.log(result)
})
.catch(error=>
{
    console.log(error)
})
.finally(()=>
{
console.log("Operation Completed")
})