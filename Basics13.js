//SCOPE
let a=10
function outer()
{
    let b=20
    function inner()
    {
      let c=a+b
      console.log(c)
    }
    inner()
    //console.log(c)
}
outer()