/*
This project covers lessons 001 to 018
of "Learn JavaScript in Arabic 2021"
*/
// ===== Part 1: Console Styling =====
//TODO #1
console.log("%cWelcome To Our %cCafe","color: blue; font-size: 30px","color: brown; font-size: 30px;");
//TODO #2
console.warn("Please check the order before printing the receipt!")
console.error("Error404!")
//TODO #3
console.table([{Name: "Smart Receipt Generator", Level: "Mid", Lessons: "001-018"}]);

// ===== Part 2: Variables =====
//TODO #4
const cafeName = "Coffee Revo";
const taxRate = 0.14;
const serviceRate = 0.1;
const discountRate = 0.05;
//TODO #5
let customerName = "shahd";
let tableNumber = 5;
let numberOfFriends = 3;
//TODO #6
const coffeePrice = 20;
let coffeeQty = 2;
const teaPrice = 10;
let teaQty = 1;
const mangoPrice = 60;
let mangoQty = 3;
const lemonadePrice = 30;
let lemonadeQty = 4;
//TODO #7
//because var is function-scoped rather than block-scoped, allows silent redeclarations and hoists with an initial value of undefined
//TODO #8
//let 1name = "shahd";     =>    start with a number
//let name@nnn = "";       =>    contain a @
//let const =   ;          =>    use reserved keywords

// ===== Part 3: Data Types =====
//TODO #9
console.log(typeof cafeName);
console.log(typeof taxRate);
console.log(typeof serviceRate);
console.log(typeof discountRate);
console.log(typeof customerName);
console.log(typeof tableNumber);
console.log(typeof numberOfFriends);
console.log(typeof coffeePrice);
console.log(typeof coffeeQty);
console.log(typeof teaPrice);
console.log(typeof teaQty);
console.log(typeof mangoPrice);
console.log(typeof mangoQty);
console.log(typeof lemonadePrice);
console.log(typeof lemonadeQty);
//TODO #10
console.log(typeof "10");
console.log(typeof 10)
//"10"  is a string        ,   10   is a number

// ===== Part 4: Calculations =====
//TODO #11
const coffeeTotal = coffeePrice * coffeeQty;
const teaTotal = teaPrice * teaQty;
const mangoTotal = mangoPrice * mangoQty;
const lemonadeTotal = lemonadePrice * lemonadeQty;
//TODO #12
let subTotal = coffeeTotal + teaTotal + mangoTotal + lemonadeTotal;
//TODO #13
const discountAmount = subTotal * discountRate;
const afterDiscount = subTotal - discountAmount;
//TODO #14
const taxAmount = afterDiscount * taxRate;
const serviceAmount = afterDiscount * serviceRate;
//TODO #15
const finalTotal = afterDiscount + taxAmount + serviceAmount;
//TODO #16
const everyFriend = finalTotal / numberOfFriends;
//TODO #17
const remainder = Math.floor(finalTotal) % numberOfFriends;
//TODO #18
const priceAfterTwoYears = finalTotal * (0.05**2);

// ===== Part 5: Strings =====
//TODO #19
const receiptHeader = "\n\t Coffee Revo \t\n";
console.log(receiptHeader);
//TODO #20
console.log("Customer said : \"I don\'t want suger\"");
//TODO #21
console.log("C:\\Users\\Shahd\\Desktop");

// ===== Part 6: Building the Receipt =====
//TODO #22
const receipt1 = receiptHeader + 
"\n___________CustomerInfo________"+
"\nCustomer : " + customerName +
"\nTable : " + tableNumber +
"\nFriends : " + numberOfFriends +
"\n___________Orders_____________"+
"\nCoffee : " + coffeePrice + "x" + coffeeQty + "=" + coffeeTotal +
"\nTea : " + teaPrice + "x" + teaQty + "=" + teaTotal +
"\nMango : " + mangoPrice + "x" + mangoQty + "=" + mangoTotal +
"\nLemonade : " + lemonadePrice + "x" + lemonadeQty + "=" + lemonadeTotal +
"\n___________Info_____________" +
"\nSubtotal : " + subTotal +
"\nDiscount : " + discountAmount +
"\nAfter Discount : " + afterDiscount +
"\nTax : " + taxAmount +
"\nService : " + serviceAmount +
"\n___________Final Total_____________" +
"\nTotal : " + finalTotal +
"\nEvery Friend : " + everyFriend +
"\nRemainder : " + remainder ;

//TODO #23
const receipt2 = `
${receiptHeader}

__________CustomerInfo__________
Customer : ${customerName}
Table : ${tableNumber}
Friends : ${numberOfFriends}

__________Orders__________
Coffee : ${coffeePrice} x ${coffeeQty} = ${coffeeTotal}
Tea : ${teaPrice} x ${teaQty} = ${teaTotal}
Mango : ${mangoPrice} x ${mangoQty} = ${mangoTotal}
Lemonade : ${lemonadePrice} x ${lemonadeQty} = ${lemonadeTotal}

__________Info__________
Subtotal : ${subTotal}
Discount : ${discountAmount}
After Discount : ${afterDiscount}
Tax : ${taxAmount}
Service : ${serviceAmount}

__________Final Total__________
Total : ${finalTotal}
Every Friend : ${everyFriend}
Remainder : ${remainder}`;
//TODO #24
console.log("Receipt Using Concatenation: ");
console.log(receipt1);
console.log("Receipt Using Template Literals: ");
console.log(receipt2);
//TODO #25
document.write("<pre>" + receipt2 + "</pre>");
//TODO #26
alert(`Final Total : ${finalTotal} 
Every Friend : ${everyFriend}`);
