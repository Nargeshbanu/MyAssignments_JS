let str1
function strmaniplatn(str1){
let strlen=str1.length
console.log("The string Entered is " + str1)
console.log("The length of the string is "+strlen)
for (i=strlen;i>=0;i--){
    console.log(str1.charAt(i))
}
}
strmaniplatn("newlife");
strmaniplatn("TESTLEAF");