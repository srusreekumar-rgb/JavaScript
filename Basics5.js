//String array functions

let day="Tuesdayesey"  //index starts with 0
console.log(day.length)
let subday=day.slice(0,4) //last index is not included i.e 4th index
console.log(subday)
console.log(day[1])

let splitday=day.split("s") //dividing tuesday based on letter s i.e. before s and after s
console.log(splitday[0]) //first split until s
console.log(splitday[1]) // second split till s
console.log(splitday[2]) // third split after s


let date="23"
let nextdate="27"
let difference=parseInt(nextdate)-parseInt(date)
console.log(difference)

let newquote=day+" is funday"
console.log(newquote)

let val=newquote.indexOf("day") // will search untill we find day. Index is 4 for the word day. It will take the value of d
console.log(val)

let value=newquote.indexOf("day",5) // last indexofday=4. from 5th postion we need to search for day and print that value of d
console.log(value)

//how many times day is there in sentence
let count=0
while(val!==-1) // current val= 4 then from 4 till -1 we will come out of loop
{
    count++
    val=newquote.indexOf("day",val+1)
}
console.log("Number of times 'day' appears =", count);
console.log(val)
