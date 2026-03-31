// Reverse a string 

let str='level'

let rev=""

for(let i=str.length;i>=0;i--)
{
    rev=rev+str.charAt(i)
   
 
}
console.log("The string got reversed", rev)

//Verify the word is palindrome

if(str==rev)
{
    console.log("The given word is Palindrome")
}
else{
    console.log("The given word is not a palindrome")
}