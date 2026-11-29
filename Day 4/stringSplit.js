// Given a string s consisting of words and spaces, 
// return the length of the last word in the string.
// Example 1 & 2:
let strng1
function spltstrng(strng1){
spltwrds=(strng1.split(" "))
let l=spltwrds.length
let l1=spltwrds[l-1].length
console.log("the last word is "+ spltwrds[l-1])
console.log("the length of the last word is " + l1)
}
spltstrng("Hello World")
spltstrng("fly me to  the  moon")

