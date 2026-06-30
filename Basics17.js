//CALLBACK HELL
//MULTIPLE CALLBACK FUNCTIONS

function getUser(callback)
{
    setTimeout(()=>
    {
        console.log("User fetched")
        callback({id:1})
    }, 1000);

}
function getOrders(userid,callback)
{
    setTimeout(()=>
    {
        console.log("Orders fetched")
        callback([101,102])
    }, 1000);
}
function getOrderDetails(orderid,callback)
{
    setTimeout(()=>
    {
        console.log("Order details fetched")
        callback({orderid,amount:500})
    }, 1000);
}
function processPayment(order,callback)
{
    setTimeout(()=>
    {
        console.log("Payment processed")
        callback("Success")
    }, 1000);
}
getUser((user)=>
{
    getOrders(user.id,(orders)=>
    {
        getOrderDetails(orders[0],(order)=>
        {
           processPayment(order,(status)=>
           {
             
            console.log("Payment status", status)

           })
        })
    })
})
