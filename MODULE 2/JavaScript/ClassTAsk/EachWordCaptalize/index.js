var sentence = "my name is hooriA";
var words = sentence.split(" "); // Split by space

for (var i = 0; i < words.length; i++) {
  words[i] = words[i][0].toUpperCase() + words[i].slice(1).toLowerCase();
}

var capitalizedSentence = words.join(" ");
console.log(capitalizedSentence); 
