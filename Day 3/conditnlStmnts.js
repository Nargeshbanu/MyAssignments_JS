
let brwsrtyp
function launchBrowser(brwsrtyp){
    if (brwsrtyp==="Chrome"){
        console.log("Chrome browser launched");}
        else if (brwsrtyp==="Safari"){
        console.log("Safari browser launced");}
        else if (brwsrtyp==="Netscape"){
        console.log("Netscape browser launced");}
        else if (brwsrtyp==="Edge"){
        console.log("Microsoft Edge browser launced");}
        else {
        console.log("Enter Valid Value between Chrome/Safari/Netscape/Edge");}
        
    }
let testTyp
function runTests(testTyp){
    switch (testTyp){
        case "Smoke":
            console.log("Smoke testing started");
            break;
        case "Sanity":
            console.log("Sanity testing started");
            break;
        case "Regression":
            console.log("Regression testing started");
            break;
        default:
            console.log("Smoke testing started");
            break;

}}
launchBrowser("Chrome");
runTests("Smoke");
