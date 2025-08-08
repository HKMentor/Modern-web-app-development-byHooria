// Create Current Date:
var date = new Date();
console.log(date); //current date and time

//Extract infomation
console.log("Year:", date.getFullYear());
console.log("Month:", date.getMonth()+ 1);
console.log("Date:", date.getDate());
console.log("Day Index:", date.getDay());
console.log("Hours:", date.getHours());
console.log("Minutes:", date.getMinutes());



console.log("\n Get Day Name: ");
var days = ["Sun" , "Mon", "Tue", "Wed", "Thurs", "Fri", "Sat"];
console.log("Today is:" , days[date.getDay()]);


console.log("\n 5. Find Days Between Two Dates");
 var start = new Date("August 01, 2025");
 var end = new Date("August 14, 2025");

 var diff = end.getTime() - start.getTime();
 var days  = diff / (1000 * 60 * 60 * 24);
 console.log("Days between: ", days);
 

console.log("\n 6. Custom Date Creation:");
 var myDate = new Date("Decemmber 25, 2025");
 console.log(myDate);
 

console.log("\n7. Set New Year on Current Date:");
var date = new Date();
console.log("Before :", date);
date.setFullYear(2025);
console.log("After:", date);


console.log("\n  Custom Date Set Karna");

var date = new Date();
console.log("old Date:", date);

date.setFullYear(2001);
console.log("Updated Year:", date);






