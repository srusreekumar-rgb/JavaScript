//callback functions
function greet(name,callback)
{
console.log("Hello "+name)
callback();
}
function callme()
{
    console.log("I am a callback function")

}
greet("Anu",callme)
