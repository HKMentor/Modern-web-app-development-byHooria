// script.js

// DOM Elements
const form = document.getElementById("guessForm");
const message = document.getElementById("message");
const input = document.getElementById("numberInput");
const avatar = document.getElementById("avatar");
const body = document.body;

// Generate random number between 1 and 10
const correctAnswer = Math.floor(Math.random() * 10) + 1;
console.log("Correct Answer:", correctAnswer); // for testing

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const guess = Number(input.value);
  input.value = "";

  // Reset avatar
  avatar.classList.remove("win", "lose");
  body.classList.remove("win-bg", "lose-bg");

  if (guess === correctAnswer) {
    message.textContent = "🎉 Congratulations! You guessed the number!";
    avatar.classList.add("win");
    body.classList.add("win-bg");
  } else if (
    guess === correctAnswer + 1 ||
    guess === correctAnswer - 1
  ) {
    message.textContent = `😅 Close! The number was ${correctAnswer}.`;
    avatar.classList.add("lose");
    body.classList.add("lose-bg");
  } else {
    message.textContent = `❌ Wrong guess! The number was ${correctAnswer}. Try again!`;
    avatar.classList.add("lose");
    body.classList.add("lose-bg");
  }
});
