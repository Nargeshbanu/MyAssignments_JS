// var vs let vs const and understand variable scoping
var browserVersion ="Chrome"
function getBrowserVersion(){
 if (browserVersion==="Chrome"){
    var browserVersion="this is Chrome browser"}
    console.log(browserVersion) 
 }
 getBrowserVersion()
 
 let browservErsion ="Chrome"
function getbrowserVersion(){
 if (browservErsion==="Chrome"){
    let browservErsion= "this is the Chrome browser"}
    console.log(browservErsion) 
 }
 getbrowserVersion()