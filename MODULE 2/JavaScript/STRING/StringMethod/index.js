//slice(start, end) - retunr part of string.
var str = "JavaScript";
console.log(str.slice(0, 4)); //Java
console.log(str.slice(-6));//Script

//replace(old ,new) or /pattern/g
// Replace first match or all (with regex)
var str = "I love JavaScript. JavaScript is powerful!";
console.log(str.replace("JavaScript" , "JS"));
//  I love JS. JavaScript is powerful!

console.log(str.replace(/JavaScript/g, "JS"));
//thora short kr k batou me images k sth nichy likhun gi


/*
charAt(index)
Returns character at specific index.
*/
var name = "Hooria";
console.log(name.charAt(0));
console.log(name.charAt(name.length - 2));

//📚 2. indexOf() and lastIndexOf()
var text = "JS is the best.  JS is love"
console.log(text.indexOf("JS"));
console.log(text.lastIndexOf("JS"));

/*
✔ Finds the position of substring
✔ Returns -1 if not found
*/


//Use caSE Example
var str = "The quiz was canceled today";
let i = str.indexOf("canceled")
if (i !== -1){
    str = str.slice(0, i) + "postponed" + str.slice(i + 8);
}
console.log(str);
