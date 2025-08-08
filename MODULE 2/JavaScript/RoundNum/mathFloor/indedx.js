
/*
Math.floor() - Round Down Always
USe: Always round DOWN to the previous integer.
*/
console.log(Math.floor(6.9)); //6
console.log(Math.floor(-6.1)); //-7

/*
✔ Even 6.9999 becomes 6

Real-life use: Calculating full units consumed, discount steps, etc.
*/


//4.Difference with Negative Number
console.log(Math.round(-3.5)); // -3
console.log(Math.ceil(-3.5)); // -3
console.log(Math.floor(-3.5)); // -4
//🧠 Interview Tip: Understand how signs affect rounding.

//5.Math.random() - Random Numberr (0 to <1)
console.log(Math.random());

/*
✔ Generates a pseudo-random number between 0 and 1
✔ Use Math.floor() to make usable numbers
*/
Math.floor(Math.random() * 10) + 1;  //1 to 10
/*
Real-life use:

Games (guessing, lottery)

Random ID generation

CAPTCHA generation
*/