// //✅ parseInt() → Converts to integer
// var str = '1.79';
// console.log(parseInt(str)); // 1
// console.log(typeof parseInt(str)); //number
// //✅ parseFloat() → Converts to floating point number
// console.log(parseFloat("1.79")); //1.79
// //✅ Using Radix in parseInt(string, radix)
// //Radix means number system base
// console.log(parseInt("11" , 2)); // 3  (Binary 11 = Decimal 3)
// console.log(parseInt("11", 8)); //9 octal
// console.log("11", 10);//11 decimal


// //2. String to Number Conversion
// // parseInt() == Convert to integer == '23.9' | 23
// // parseFloat() == Convert to floating number == '23.9' | 23.9
// // Number() == Convert to number (int/float) == '23.9' | 23.9
// // toString() == Number to String == 56 | '56'
// console.log(parseInt('23.9'));
// console.log(parseFloat('23.9'));
// console.log(Number('56.7'));

// var num = 56;
// console.log(num.toString());


// 3. Decimal Point Control with toFixed()
//Use toFixed(n) to fix decimal length

var decimal = 34.457786;
console.log(Number(decimal.toFixed(3)));
console.log(Number(decimal.toFixed(0)));












