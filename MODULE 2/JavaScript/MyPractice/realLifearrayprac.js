//School Bag Example
console.log("School Bag Example");

var schoolBag = [];

//add items
schoolBag.push("Notebook");
schoolBag.push("Pencil","Eraser");
console.log(schoolBag);

//remove last item
schoolBag.pop();
console.log(schoolBag);

//add item at start
schoolBag.unshift("LunchBox");

console.log(schoolBag);

//remove firts item
schoolBag.shift();
console.log(schoolBag);



//.slice() vs .splice()
console.log('\n .slice() vs .splice():');
var  fruits = ["apple", "banana", "mango"];
var newFruits = fruits.slice(0,2);

console.log(newFruits);
console.log(fruits);


console.log("\n SPlice");

var fruits = ["apple", "banana", "mango"];
console.log(fruits);

fruits.splice(1,1,"Peach")
console.log(fruits);
