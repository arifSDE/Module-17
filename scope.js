// 1. Global Scope 
let name="Arif";
if(true){
    console.log(name);
}

for (let i=0; i<5; i++){
    console.log(name);
}

// 2.Block Scope 
if(true){
    let age=53;
    console.log(age);

}


// 3.fucntion scope

function add(a,b){
    let sum=a+b;
    return sum;

}

console.log(add(10,15))

