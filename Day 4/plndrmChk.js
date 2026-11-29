let str1
 function plndrmchk(str1){
     let l= str1.length
 for(i=0;i<=l/2;i++){
 if(str1.charAt(i)!==str1.charAt(l-1)){
     console.log(str1+" is not a palindrome")
     return
      }
      l=l-1;
   }
   console.log(str1 + " is a palindrome")
}
plndrmchk("racecar");
plndrmchk("nargesh");
plndrmchk("madam");


