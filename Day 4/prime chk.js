//to print prime number between 1 till 100
console.log("1 is neither Prime nor composite");
for (i=2;i<=100;i++){
    let prmflg=0
    for (j=2;j<i;j++){
        if (i % j === 0) {
        prmflg = 1;
        break;
    }
}
if (prmflg == 0) {
    console.log(i);
}
}
