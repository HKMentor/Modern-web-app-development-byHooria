// //Nested Array
// const employe = [
//   ["Manager", "Assistant Manager"],
//   ["Developer", ["FrontEnd", "BackEnd"]],
//   ["HR"],
// ];
// console.log(employe); //[ 'Manager', 'Assistant Manager' ]
// console.log(employe[0]);
// console.log(employe[1]); //[ 'Developer', [ 'FrontEnd', 'BackEnd' ] ]
// console.log(employe[2]); //[ 'HR' ]

// console.log(employe[0][1]); //Assistant Manager
// console.log(employe[1][0]); //Developer
// console.log(employe[1][1]); //[ 'FrontEnd', 'BackEnd' ]
// console.log(employe[1][1][0]); //FrontEnd
//  console.log(employe[2]); //[ 'HR' ]
// console.log(employe[2][0]); //HR


 
//SHallow Copy (slice method
// var books = ["english", ['phy-1','phy-2' ],'math'];
// var books2 = books.slice();
// books2[1][1] = 'chem'
// console.log(books);
/*
🧠 Interview Note: Deep copy ke liye structuredClone() ya JSON.parse(JSON.stringify()) use karo.
*/

// //Practice Interview EExample:
// let task = [];

// // Add new tasks
// task.push("Check EMail");
// task.unshift("Login")

// console.log(task);

// // Remove tasks
// task.pop();
// task.shift();
// console.log(task);


// // 2. Reference Copy (Direct Clone)
// var nestedArray = ["a", ["b", ["c"]]];
// var clone = nestedArray;
// clone[1][1][0] = "changed";

// console.log(clone);


// 3. slice(start, end) — Return new array, original unchanged

// var colors = ["red", "yellow", "orange", "pink","green","blue", "black", "purple"];
// console.log(colors.slice());
// console.log(colors.slice(3));
// console.log(colors.slice(-2));
// console.log(colors.slice(2, 6)); 
// // Output: ["orange", "pink", "green", "blue"]


//4. splice(startIndex, deleteCount, addItem1, addItem2...)
// var colors = ["red", "yellow", "orange", "pink", "green"];
// colors.splice(2, 1, "white", "black");
// console.log(colors);


//Real-World Example
// var shoppingCart = ["eggs", "milk", "bread"];

// //add item
// shoppingCart.push("butter");
// console.log(shoppingCart);

// //remove out of stock
// shoppingCart.splice(shoppingCart.indexOf("milk"),1);
// console.log(shoppingCart);

// //view cart 
// console.log(shoppingCart);

//For  Loop syntax
// for (intialization , condition , updation){
//     //block of code
// }

// for ( var i = 1; i < 15; i++){
//     console.log("Hello world", i)
// }

//Array + for Lopp
// var arr = ["apple", "banana", "cherry"];
// for (var i = 0; i < arr.length; i++){
//     console.log("fruits:" , arr[i] , "is so yyummy");
    
// }

/*
Cleanest City Example (Very Important Logic)
*/
// var CleanestCities = ["karachi", "Pehsawar", "Islamabad", "Lahore", ];
// var city = prompt("Enter city name :");
// var isFound = false;

// for ( var i = 0; i < CleanestCities.length; i++){
//     if (city === CleanestCities[i]){
//         isFound = true;
//         alert("yes " + city + " is in the list of cleanest cities.")
//         break;
//     }
// }

// if (isFound === false){
//     alert("city not found in cleanest list")
// }

//Real-Life Interview Example:
// var list = ["pen", "pencil","eraser"];
// var search = "pen";
// var found = false;

// for (var i = 0; i<list.length; i++){
//     if(search === list[i]){
//         found = true;
//         break;
//     }
// }
// console.log(list);


//1. Simple Array Print Using Loop
// var users = ["shumaila","riifaat","noreen", "hania","ayesha"]

// for(var i = 0; i < users.length; i++){
//     document.writeln(`<h2> hi girls ${users[i]}</h2>`)
// }

// //2. Nested Array Print (Double Loop)

// var nestedArray = [ ["a","b","c"], ["x","y","z"],["e","f","g","h"]]

// for (var i = 0; i < nestedArray.length ; i++){
//     document.writeln(`<h1>Outer Loop --- ${nestedArray[i]}</h1>`)

//     for(var j = 0; j < nestedArray[i].length; j++){
//         document.writeln(`<p> INnner Loop --- ${nestedArray[i][j]}</p>`)
//     }
// }

// // 3. Print Counting in Blocks of 10
// for (var i = 1; i <= 100; i += 10) {
//   for (var j = i; j < i + 10; j++) {
//     document.writeln(j + " ");
//   }
//   document.writeln("<br>");
// }

// //  4. Table with Custom Start & End
// var start = +prompt("Start Number");
// var end = +prompt("ENd Number");
// var Number = +prompt("Enter NUmber");

// for (var i = start; i <= end; i++)
//     document.writeln(`<h1>${Number} X ${i} = ${Number * i}</h1>`)


// // Interview-Use Examples:

// var list = [ "Ali", "Fatima", "Hooria"];
// for (var i = 0; i < list.length; i++){
//     if (list[i] === "Hooria"){
//         console.log("found!");
//         break;
//     }
// }
// console.log(list);



// //1. Finding Maximum Number in Array
// var number = [5 , 89 ,45, 103, 78 ,23 , 99];
// var max = number[0];

// for (var i = 1; i < number.length; i++){
//     if(number[i] > max){
//         max = number[i];
//     }
// }
// console.log(max);
//High score, maximum price/product, largest number finding, etc.



// //2. Ascending Order (Bubble Sort Logic)
// var numbers = [8, 5, 9, 2, 1, 7, 3];
// for (var i = 0; i < numbers.length; i++) {
//   for (var j = 0; j < numbers.length; j++) {
//     if (numbers[j] > numbers[j + 1]) {
//       var temp = numbers[j];
//       numbers[j] = numbers[j + 1];
//       numbers[j + 1] = temp;
//     }
//   }
// }
// console.log(numbers); // [1, 2, 3, 5, 7, 8, 9]

// /*
// Yeh algorithm har number ko uske next se compare karke chhota number pehle laata hai.

// Bubble sort ka basic version hai.

// 💡 Real-World Use:
// Data sorting, product price sorting, leaderboard arrangement.


// */


// let result = 0;
// for (let i = 0; i < 5; i++) {
//   result += i;
// }
// document.write(result);

console.log("10" - 5);

console.log([] + []);

console.log(Boolean(0));

console.log("5" + 5 - 5);

console.log("Hello World".substring(1, 4));

console.log(5 > 4 ? 'yes' : 'no');

console.log(0 == false);

console.log(null === undefined);


console.log([] == []);

console.log(typeof null);

console.log('5' - 3);

console.log(Math.floor(4.7));

console.log(typeof []);
console.log(2 + "2" + 2);
console.log(typeof typeof 1);
console.log(('b' + 'a' + + 'a' + 'a').toLowerCase());

const isTrue = true == [];
const isFalse = true == ![];

console.log(isTrue + isFalse);


let array = [1, 2, 3];
array[6] = 9;
console.log(array[5]);

// console.log(018 - 015);
