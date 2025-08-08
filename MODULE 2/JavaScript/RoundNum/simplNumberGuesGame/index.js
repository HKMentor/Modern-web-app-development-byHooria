var userInput = +prompt("Guess the number (1-10)");
var correctAns = Math.floor(Math.random() * 10)+1;

if (userInput === correctAns){
    alert(" You Win");
}else if (userInput === correctAns + 1 || userInput === correctAns -1){
    alert("Almost there!")

}else{
    alert("Try Again")
}
/*
💡 Skills Tested:

Random numbers

Conditional logic

Math methods

*/
