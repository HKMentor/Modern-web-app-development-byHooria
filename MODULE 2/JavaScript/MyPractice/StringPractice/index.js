var userText = prompt("ENter a sentence with 'Quiz'");
var update = userText.replaceAll("Quiz", "Test")

document.writeln("<h2>Original:</h2>"  + userText);
document.writeln("<h2>UPdated: </h2> " + update)