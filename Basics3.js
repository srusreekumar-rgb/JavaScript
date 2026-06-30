var marks=Array(6)
//two diff ways of assigning values to an array
var marks=new Array(20,40,35,10,27,100)
var marks=[20,40,35,10,27,100]
console.log(marks[2] +"," + marks[3])
marks[3]=14
console.log(marks)
console.log(marks.length)
marks.push(65) //Adds an element at the end of the array
console.log(marks)
marks.pop() //Removes an element at the end of the array
console.log(marks)
marks.unshift(12) //Adds an element at the beg of the array
console.log(marks)
marks.shift() //Removes an element from the beg of the array
console.log(marks)
console.log(marks.indexOf(100))
console.log(marks.includes(120))  //returns false as we dont have 120 element in the array
console.log(marks.includes(100))  //returns true as we have element 100 in array
let submarks= marks.slice(2,5) //5th index will be excluded
console.log(submarks)
let sum=0
for(let i=0;i<marks.length;i++)  //calculate sum of elements in the array
{
    console.log(marks[i])
    sum=sum+marks[i]
    console.log(sum)
}

//calculate sum of elements in the array using reduce method
let total=marks.reduce((su,m)=>su+m,0)  //marks array m is each element of marks array su is where the value sum is 
// holded /shud be stored. O is intialization of su
console.log(total)
let average=marks.reduce((avg,m)=>avg+m/marks.length,0)
console.log(average)  //average is having value of avg

let evenscores=[]; //to store even numbers
let scores=[12,13,14,15,16] //only the even numbers inside scores will be stored in evenscores.
for(let i=0;i<scores.length;i++)
{
    if(scores[i]%2==0)
    {
        evenscores.push(scores[i]); //pushed at the end
    }
}
console.log(evenscores)
let newfilterevenscores=scores.filter(s=>s%2==0) //s is each element inside scores
console.log(newfilterevenscores)

let mappedarray=newfilterevenscores.map(s=>s*3) 
// s is each element in newfilterevenscores. 
console.log(mappedarray)
let totalval=mappedarray.reduce((sum,val)=>sum+val,0)
console.log(totalval)

let sumvalue = scores.filter(s=>s%2==0).map(s=>s*3).reduce((sum,val)=>sum+val,0)
console.log(sumvalue)

let fruits=["Banana","Mango","Guava","Apple","Grapes"]
console.log(fruits.sort()) //will print in ascending order
console.log(fruits.reverse()) //will print in desc order

var scores1=[12,3,19,16,14]
console.log(scores1.sort())
console.log(scores1.sort((a,b)=>a-b)) //Ascending
console.log(scores1.sort((a,b)=>b-a)) //Decending

