// Skip to main content
// Google Classroom
// Classroom
// Front-End Web Dev - A [SISW315][IFMI351]
// Selasa-Kamis[08.40 - 10.00]
// Home
// Calendar
// Gemini
// Enrolled
// To-do
// E
// Entre (SK - 13.00) A
// Semester I - 2025/2026
// 2
// 251 MIS A
// F
// Front-End Web Dev - A [SISW315][IFMI351]
// Selasa-Kamis[08.40 - 10.00]
// I
// Introduction to Database
// Pararel D Semester I 2025 2026
// S
// Statistic and Probability
// A
// P
// PRE-INTERMEDIATE ENGLISH I
// PARRAREL I
// T
// The Exemplary Living II D Semester 2, 2024/2025
// Friday (10.00 - 12.00 am) GK 1 406
// Archived classes
// Settings
// Pertemuan 5Material details
// Pertemuan 5
// Stenly Adam
// •
// 2:05 PM
// IIFE & Callback Function

// index.js
// Javascript
// Class comments

// Add class comment…

// // IIFE & Callback Function

// // 1. IIFE (Immediately Invoked Function Expression)
// //    self-executing anonymous function

// (function () {
//   console.log("Hello World");
// })();

// //With parameter & return value
// let output = (function (fullName) {
//   return "Hello " + fullName;
// })("John Doe");

// console.log(output);

// //2. Callback Function
// //   function passed into another function as an argument

// // function greetings(callback) {
// //   callback();
// // }

// // //Function as args must be a anonymous function
// // greetings(function () {
// //   console.log("Hello Callback");
// // });

// //Callback function with parameter & return value
// function greetings(callback) {
//   let output = callback("John Doe");
//   return output;
// }

// //Function as args must be an anonymous function
// let output2 = greetings(function (fullName) {
//   return "Hello " + fullName;
// });

// console.log(output2);

// //Exercise #01
// //Buatlah program untuk menghitung BMI dengan menggunakan
// //IIFE & Callback Function (with parameter & return value).
// // Bisa dilihat di mini exercise sebelumnya
