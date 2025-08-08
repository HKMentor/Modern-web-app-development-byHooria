//Mini User info App
var name = prompt("What is your name?");
var age = +prompt("How old are you?");
var hobby = prompt("What is your fav Hobby?");

if (age >= 18){
    alert("Hello " + name + ", you're an adult!");
}else{
    alert("Hi " + name + ", enjoy ur Childhood");
}

console.log("User Info:");
console.log("Name: ", name);
console.log("Age: " , age);
console.log("Hobby: ", hobby);

