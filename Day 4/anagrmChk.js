let str1
let str2
function isAnagram(str1,str2){
let str11 = str1.toUpperCase()
let str21 = str2.toUpperCase()
let str111=str1.split("").sort()
let str211=str2.split("").sort()
if (str1.length !== str2.length){
    console.log (str1 +" "+ str2+" are not Anagrams")
   }else if(str111.join()===str211.join()){
    console.log(str1 +" "+ str2+" are Anagrams")}
    else{
        console.log(str1 +" "+ str2+" are not Anagrams")
}
}
isAnagram("listen","silent")
isAnagram('hello', 'world') 

