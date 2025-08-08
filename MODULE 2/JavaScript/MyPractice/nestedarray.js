//Nested Array
console.log("Nested Array");

var foods = [
    "Egg",
    "Milk",
  ["Apple",["Red","Green","Golden"], "Banana"]
];

//Access: "Apple"
console.log(foods[2][0]);
//Acsess: "Green"
console.log(foods[2][1][1]);
//Access: "Banana"
console.log(foods[2][2]);

//Variable Copy – Primitive vs Reference Types
console.log("\n Variable Copy – Primitive vs Reference Types");
//🔹 Primitive (like number, string) → copy banata hai
var x = 5;
var y = x;

x = 10;
console.log(x);
console.log(y);

console.log("\n 🔹 Reference (like array, object) → memory reference share hota hai");
var books1 = ["English","Math"];
var books2 = books1;

books2[0] = "Urdu";

console.log(books1);
console.log(books2);
// Reason: Dono variable same jagah ko point kar rahe hain.


console.log("\n Shallow Copy using .slice()");
var subjects = ["Math", "Bio", "Chemistry"];
var subjects2 = subjects.slice();

subjects2[1] = "Physic";

console.log(subjects);
console.log(subjects2);
//.slice() sirf first level copy karta hai. Nested arrays linked hi rehte hain.


console.log("\n Push / Pop / Shift / Unshift — aur examples \n");
console.log("Push:");

var names = ["Ali", "Sara"];
names.push("Hooria")
console.log(names);

console.log("Pop:");
var names = ["Ali","Sara","Hooria"];
var remove = names.pop();
console.log(remove);
console.log(names);


console.log("Unshift:");
var color = ["Red","Blue"];
color.unshift("Pink");
console.log(color);


console.log("Shift:");
var colors = ["pink","Red","Blue"];
var removeColor = colors.shift();
console.log(removeColor);
console.log(colors);





