var userInput = prompt("Type somthing");

if (userInput){
    alert("you type: " + userInput);
} else {
    alert("You enteres nothing! (Falsy Value");
}

// example 1

var isLoggIn = false;

if (isLoggIn) {
    console.log("Welcome back!")
}else{
    console.log("Please log in.")
}

// example 2'
var age = 18;

if (age >= 18){
    console.log("You are eligible to vote");    
}else{
    console.log("you are not eligible");

}
// A website checks if a user is old enough to register.



// example 3
var score = 75;

if (score >= 90){
    console.log("Grade: A")
}else if (score >= 80){
    console.log("Grade: B")
}else if(score >= 70){
    console.log("Grade: C");
}else{
    console.log("Grade: F")
}
// Giving grades based on marks.

// example 4
var temperature = +prompt("ENter the temperatire:");

if (temperature > 35){
    alert("Its hot outside!")
}else if(temperature >25){
    alert("Wheather is normal.");
}else{
    alert("Its cold outside!")
}

// Conditional Statements (if, else if, else)


/*
what is if , else if , else?

if     : check a consition . if it's true, runs the block of code.
else if  : check another condition if the first one is false .
else : Runs when no above condition are true.
*/
// exampl 5 basic if ... else 
const chutti = false;

if (chutti){
    console.log("Humein chutti chayi!")
}else {
    console.log("Ana paryga!")
}
// chutti is false, so else block runs and prints "Ana parega".


// example 6 else if ( always true string)
 var chuti = false;

if (chuti){
    console.log("Humein chutti chahyi!");
}else if ( "request"){
    console.log("Please chutti dey dein!")
}else {
    console.log("Ana pryyga!")
}

// "request" is a non-empty string, which is always truthy.

// So else if("request") will always run, unless chutti is true.

// example 7 Rainy Weather
var isRain = true;

if (isRain){
    console.loga("Umbrella le lo!");
}else{
    console.log("Sunglasses le lo!")
}
// This logic is used in weather apps or responsive UI.

// example 8 Even/Odd checker
var number = +prompt("Enter your Number");

if (number % 2 === 0){
    console.log("Even Number");
}else {
    console.log("Odd Number");
}

/*
% is modulus operator. It gives remainder.

If remainder is 0, number is even.
*/

// example 9 Campare to 10
var number = +prompt("ENter your number");

if (number > 10){
    console.log("Greater than 10")
}else if (number < 10){
    console.log("less than 10")
}else{
    console.log('Equal to 10');
}
// Useful for form validations or number checking games.

// example 10 Login System (Nested if)
var email = "abc@gmail.com";
var pasword = "12345xyz";

var userEmail = prompt("Enter your email:");
var userPasword = prompt("Enter your password:");

var isLoggIn = false;

if (userEmail === email){
    if (userPasword === pasword){
        isLoggIn = true;
        console.log("User logged in succesfuly!")
    }else{
        console.log("Invalid password!")
    }

}else{
    console.log("Invalid email!")
}

if (isLoggIn){
    console.log("Redirect to profile page");
}else{
    console.log("Redirect to loggin page")
}

/*
This is how a real login system works:

First check email

Then check password

Redirect based on login success or failure
*/