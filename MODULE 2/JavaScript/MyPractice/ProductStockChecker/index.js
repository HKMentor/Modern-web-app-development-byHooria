// console.log("Product Stock Checker");

// // Store ka stock list
// var products = [
//   { name: "Laptop", inStock: true },
//   { name: "Mobile", inStock: false },
//   { name: "Headphones", inStock: true },
//   { name: "Smartwatch", inStock: true },
//   { name: "Charger", inStock: false }
// ];

// // ✅ FOR LOOP: Show all available products
// console.log("Available Products:");
// for (var i = 0; i < products.length; i++) {
//   if (!products[i].inStock) {
//     continue; // Skip out-of-stock item
//   }
//   console.log("- " + products[i].name);
// }

// // ✅ WHILE LOOP: Search a product by name
// var search = prompt("Search for a product (case-sensitive):");
// var index = 0;
// var found = false;

// while (index < products.length) {
//   if (products[index].name === search) {
//     found = true;
//     if (products[index].inStock) {
//       console.log("✅ " + search + " is in stock.");
//     } else {
//       console.log("❌ " + search + " is out of stock.");
//     }
//     break;
//   }
//   index++;
// }

// if (!found) {
//   console.log("❓ Product not found in our list.");
// }

// // ✅ DO...WHILE LOOP: Ask user if they want to search again
// var tryAgain;
// do {
//   tryAgain = prompt("Do you want to search again? (yes/no)").toLowerCase();

//   if (tryAgain === "yes") {
//     var newSearch = prompt("Enter another product name:");
//     var foundNew = false;

//     for (var i = 0; i < products.length; i++) {
//       if (products[i].name === newSearch) {
//         foundNew = true;
//         if (products[i].inStock) {
//           console.log("✅ " + newSearch + " is in stock.");
//         } else {
//           console.log("❌ " + newSearch + " is out of stock.");
//         }
//         break;
//       }
//     }

//     if (!foundNew) {
//       console.log("❓ Product not found.");
//     }
//   }
// } while (tryAgain === "yes");

// console.log("Thanks for using our stock checker!");










































