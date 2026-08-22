// filter: filter out element and create new array based on condition 


let prices=[100,2000,300,4000,500]
// let expProduct =print.filter((elem)=>{
//     console.log(elem);
//     if(elem>-500){
//         return true;
//     }
//     return false;
// })
// console.log(expProduct)

let expProduct=prices.filter((elem)=>elem=>500);
console.log(expProduct);