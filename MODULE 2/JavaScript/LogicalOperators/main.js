// Logical Operators in JavaScript

//&& (ANd) , Both conditions must be true.

var age = 20;
var hasCNIC = true;

if (age >=18 && hasCNIC){
    console.log("You can apply for a job");
}else{
    console.log("You are not eligible.");
}

// || (OR) , At least one condition should be true.
 var  hasID = false;
 var hassPassport = true;

 if (hasID || hassPassport){
    console.log("You can enter the building")
 }else{
    console.log("Access Denied!");
 }

//  ! (Not) ,Opposite of the condition.

var isOnline = false;

if (!isOnline){
    console.log("user is offline")
}else{
    console.log("user is online!")
}