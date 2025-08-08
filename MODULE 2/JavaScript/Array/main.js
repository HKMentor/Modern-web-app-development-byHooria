// Array Example for Cities:
console.log('\n Array Example for Cities:');

var Cities = ['karachi','lahore','islamabad','sailkot'];
console.log(Cities);
console.log(Cities[0]);
console.log(Cities.length);

//push() → Add element at the end
console.log('\n push() → Add element at the end :');

var fruits = ['apple', 'banana'];
fruits.push('mango');
console.log(fruits);

//pop() → Remove element from the end
console.log('\n pop() → Remove element from the end :');

var sabzi = ['bhindi' , 'palak' , 'aloo' , 'kajar'];
sabzi.pop();
console.log(sabzi);

//unshift() → Add element at the beginning
console.log('\n unshift() → Add element at the beginning :');

var fruits = ['banana', 'mango'];
fruits.unshift('apple');
console.log(fruits);

//shift() → Remove element from the beginning
console.log('\n shift() → Remove element from the beginning');

var fruits = ['appple', 'banana', 'mango'];
fruits.shift();
console.log(fruits);

// slice(start, end) → Copy portion of array
console.log('\n slice(start, end) → Copy portion of array');
/*
Ye array ka ek portion copy karta hai without changing the original.
Real life: Tum 2 items ko alag list mein copy kar rahi ho.
*/
var fruits = ['apple','banana','mango', 'kiwi'];
var sliced = fruits.slice(1,3); //copy index 1 to 2 (3 excluded)
console.log(sliced); // [banana , mango]
console.log(fruits);

//splice(start, deleteCount, ...items) → Add/Remove/Replace
console.log('\n splice(start, deleteCount, ...items) → Add/Remove/Replace');

/*
Ye method original array ko change karta hai:

Remove karega deleteCount elements

Aur unki jagah naye items daal sakta hai

Real life: Tum list mein kisi item ko delete ya replace kar rahi ho
*/
console.log(' Remove Example:');

var fruits =['apple','banana','mango'];
fruits.splice(1,1);
console.log(fruits);

console.log(' Add Example:');

fruits.splice(1, 0, "grapes"); // add at index 1
console.log(fruits);


console.log(' Replace Example:');

fruits.splice(1, 0, "orange"); // replace index 1
console.log(fruits);
