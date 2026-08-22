function calculator(a,b,cb){
    let sum=a+b;
    cb(sum)
}


function disPlay(result){
    console.log(result);

}

console.log(disPlay (5,5))
calculator(50,30,disPlay);