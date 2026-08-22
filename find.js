// let prices=[100,3000,490,5000,2030]
// let expProduct=prices.find((elem)=>elem=>500);
// console.log(expProduct);


let phones=[
    {
        model:"iphone 15",
        prices:90000,
    },
    {
        model:"Tecno",
        prices:50000,
    },
    {
        model:"Samsung",
        prices:70000,
    },
    {
        model:"Xiomi",
        prices:20000,
    }
]
let expPhone=phones.filter(phones=>phones.prices>=50000)

console.log(expPhone)