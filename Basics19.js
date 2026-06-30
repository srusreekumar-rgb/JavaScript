//ASYNC and AWAIT FUNCTIONS
async function fetchdata(params) 
{
    try
    {
       let response=await fakeApiCall()
       console.log("Data received", response)
    }
    catch(error)
    {
        console.error("Error occured",error.message)
    }
    
}
function fakeApiCall() //a func which returns fakeapicall
{   
    return new Promise((resolve, reject) =>
         {
            setTimeout(()=>
            {
                reject(new Error("Failed to fetch data"))
            },1000);
         })
}
fetchdata()