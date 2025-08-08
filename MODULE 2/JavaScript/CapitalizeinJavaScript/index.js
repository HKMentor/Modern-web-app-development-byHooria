// // //Converting first letter to uppercase and the rest to lowercase.
// // //1.Capitalize a single word:
// // var word = "hooria";
// // var capitalized = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();

// // console.log(capitalized);

// // //2. Capitalize each word in a sentence:

// // let sentence = "hooria fatima is learning js";
// // let words = sentence.split(" ");

// // let capitalizedWords = words.map(function(word) {
// //   return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
// // });

// // let final = capitalizedWords.join(" ");

// // console.log(final); 
// // // Hooria Fatima Is Learning Js


// //Code Without Function:
// // var sentence = "hello world";

// // // Step 1: Split sentence into words
// // var words = sentence.split(" "); // ["hello", "world"]

// // // Step 2: Capitalize each word manually
// // for (var i = 0; i < words.length; i++) {
// //   var firstLetter = words[i].charAt(0).toUpperCase();
// //   var restLetters = words[i].slice(1).toLowerCase();
// //   words[i] = firstLetter + restLetters;
// // }

// // // Step 3: Join the words back into a sentence
// // var capitalizedSentence = words.join(" ");

// // console.log(capitalizedSentence); // Output: "Hello World"



// //EXample 2
// var dialog = "me tumhe ni janti ! dafa hojao";
// var uper = dialog.split(" ");

// for(var i=0; i < dialog.length; i++){
//  uper[i] = uper[i][0].toUpperCase() + uper[i].slice(1).toLowerCase();
// }
// var capitalizedSentence = words.join(" ");
// console.log(capitalizedSentence); 



//example 3
var txt = "anshra wali muhammad kapadia";

var words = txt.split(" ");
var result = "";

for (var i = 0; i < words.length; i++) {
  var word = words[i];
  result += word.charAt(0).toUpperCase() + word.slice(1) + " ";
}

console.log(result); // Anshra Wali Muhammad Kapadia
