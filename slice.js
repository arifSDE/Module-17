const fruites=["apple","Banana","Litchi","Orange","Grape"];

const sliced=fruites.slice(1,4);
// console.log(sliced)



// reduce


let arr=[10,20,30,40,50];
let sum=arr.reduce((accumulator,emem,ind,arr)=>{
        console.log(accumulator,emem,ind)
})