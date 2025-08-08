var students = ["Moiz", "Sara", "Zara"];
console.log(students);

//add to start
students.unshift("Hooria");
console.log(students);

//add to and
students.push("Aqib");
console.log(students);

//remove from start
students.shift();
console.log(students);

//remove from end
students.pop();
console.log(students);

//replace 1 item at index 1
students.splice(1,1, "hamza");

console.log(students);
