//CLOSURES
function greet()
{
    let name="Anu"
    function displayname()
    {
        return "Hello "+name
    }
    return displayname;

}
let g=greet()
//console.log(g)
console.log(g())