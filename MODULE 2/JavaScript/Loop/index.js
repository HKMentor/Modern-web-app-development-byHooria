//For LOOP
// used when you know how many times you want to repeat somthing.
console.log("For LOOP");
for (var i = 0; i <= 10; i++){
    if(i === 5){
        continue; //skip iteration when i is 5
    }
    console.log(i);
    
}

/*
While LOOP
Used when repetition   is based on a condition
*/
console.log("While LOOP");

var i = 1;
while (i <= 5){
    console.log(i);
    i++
}

/*
do...while loop
Always runs at least once, even if condition is false
*/
console.log("do...while loop");

var i = 1;
do {
    console.log(i);
    i++;
} while(i <= 3)





















