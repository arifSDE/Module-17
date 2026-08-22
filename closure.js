function createCounter(){
    let counter=0;
    return function(){
        counter++;
        return counter;
    };
}

let counter=createCounter();

// console.log(counter());
// console.log(counter());
// console.log(counter());
// console.log(counter());



function cashRegister(){
    let amount=0;
    return function(payAbleAmount){
        console.log(payAbleAmount);
        amount+=payAbleAmount;
        return amount;
    }
}

let coffeeShopCashCounter=cashRegister()
let resturantShopCounter=cashRegister()
let juiceCashCounter=cashRegister()
console.log("Coffee",coffeeShopCashCounter(200))
console.log("Coffee",coffeeShopCashCounter(200))
console.log("Resturant",resturantShopCounter(500))
console.log("Resturant",resturantShopCounter(500))
console.log("Juice",juiceCashCounter(250))