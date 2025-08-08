// var myStr = "my Awesome String";
// console.log(myStr.toUpperCase());
// console.log(myStr.toLowerCase());
// console.log(myStr.length);
// console.log(myStr[3]);


/*
 Vowel Checker Example (using prompt + .toLowerCase())
// */
// var userInput = prompt("ENter a vowel").toLowerCase();

// if (userInput === "a" || userInput === "e" || userInput === "i" || userInput === "o" || userInput === "u"){
//     console.log("Vowel");
// }else{
//     console.log("Consonant");
// }

/*
 indexOf() & lastIndexOf() – Find position of characters/words
*/
// var str = "my apple 'Awesome' StriNg . Awesome abcd, Awesome efg";
// console.log(str.indexOf("m"));
// console.log(str.indexOf("Awesome"));
// console.log(str.indexOf("awesome"));
// console.log(str.lastIndexOf("Awesome"));


//charAt(index) Method – Character get karne ke liye
//Ye method kisi string ke specific position se character return karta hai.
// var string = "Hello Pakistan";
// console.log(string.charAt(0));
// console.log(string.charAt(6));
// console.log(string.charAt(string.length -1));

/*indexOf() & lastIndexOf()
Dono methods kisi word ka position find karne ke liye use hoti hain.

indexOf(value)
Pehli dafa match hone wali value ka index return karta hai.

lastIndexOf(value)
Akhri dafa match hone wali value ka index return karta hai.
*/
// var msg = "Quiz cancle hogya , lakin next class me quiz hoga.";

// console.log(msg.indexOf("quiz"));
// console.log(msg.lastIndexOf("quiz"));
// //Note: indexOf is case-sensitive. Quiz ≠ quiz

/*
3. replace() vs replaceAll()
replace() sirf first match ko replace karta hai.

replaceAll() saare matches ko replace karta hai.
*/

var text = "Quiz is hard. Quiz is important.";
console.log(text.replace("Quiz", "Test"));     
console.log(text.replaceAll("Quiz", "Test"));   

//Older browsers may not support replaceAll() — use /Quiz/g regex instead.


/*
4. toUpperCase() and toLowerCase() == case change k liy
*/
var name = "hooria";
console.log(name.toUpperCase());

var city = "KARACHI";
console.log(city.toLowerCase());


/* 5. trim() – Whitespace hatata hai == Yani agar user accidentally extra space de de to:*/
var input = '   hel lo';
console.log(input.trim());


