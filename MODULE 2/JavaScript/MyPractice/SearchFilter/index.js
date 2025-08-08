/*
✨ Scenario:
You have a blog search feature where users type a keyword, and it highlights if the keyword is present in the blog.
*/
var blogPost = "Welcome to our blog! JavaScript is awesome Learm JavaScript.";
var searchTerm = prompt("Enter keyword to search.").toLowerCase();

if (blogPost.toLowerCase().indexOf(searchTerm) !== -1){
    console.log("Found in blog post!");
    
}else{
    console.log("NOt Found!");
    
}