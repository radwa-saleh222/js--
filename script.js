// // A. Part 1: Coding Questions (7.5 Grade):

// // 1. Convert the string "123" to a number and add 7. (0.5 Grade)
// // • Output Example: 130

// var str = "123";
// var res = +str + 7;
// console.log(res);



// // 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// // • Input Example: 0
// // • Output Example: "Invalid"

// var input = 0;
// if (!input) {
//     console.log("Invalid");
// }



// // 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// // • Output Example:1, 3, 5, 7, 9

// for (let i = 1; i <= 10; i++) {
//     if (i % 2 == 0) {
//         continue;
//     }
//     console.log(i);
// }



// // 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// // • Input Example: [1, 2, 3, 4, 5]
// // • Output Example: [2,4]

// var arr = [1, 2, 3, 4, 5];
// var res = arr.filter((item) => item % 2 == 0);
// console.log(res);



// // 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// // • Input Example: [1, 2, 3], [4, 5, 6]
// // • Output Example: [1, 2, 3, 4, 5, 6]

// var arr_1 = [1, 2, 3];
// var arr_2 = [4, 5, 6];
// var newArr = arr_1.concat(arr_2);
// console.log(newArr);



// // 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
// // • Input Example: 2
// // • Output Example: “Monday”

// var dayNumber = 2;

// switch (dayNumber) {
//     case 1:
//         console.log('Sunday');
//         break;
//     case 2:
//         console.log('Monday');
//         break;
//     case 3:
//         console.log('Tuesday');
//         break;
//     case 4:
//         console.log('Wedensday');
//         break;
//     case 5:
//         console.log('Thursday');
//         break;
//     case 6:
//         console.log('Friday');
//         break;
//     case 7:
//         console.log('Saturday');
//         break;
//     default:
//         console.log('wrong input');
// }



// //7. Create an array of strings and return their lengths using map method (0.5 Grade)
// // • Input: ["a", "ab", "abc"]
// // • Output Example: [1, 2, 3]

// var arr = ["a", "ab", "abc"];
// var res = arr.map((ele) => ele.length);
// console.log(res);



// // 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// // • Input Example: 15
// // • Output Example: “Divisible by both”

// var number = 15;

// if (number % 3 == 0 && number % 5 == 0) {
//     console.log("Divisible by both");
// } else if (number % 3 == 0) {
//     console.log("Divisible by 3 only");
// } else if (number % 5 == 0) {
//     console.log("Divisible by 5 only");
// } else {
//     console.log("Not divisible by 3 nor 5");
// }



// // 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// // • Input Example: 5
// // • Output Example: 25

// var squareOfANumber = (ele) => Math.pow(ele, 2);
// var res = squareOfANumber(5);
// console.log(res);



// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'

// const person = { name: 'John', age: 25 };

// function extractor(obj) {
//     const { name, age } = obj;
//     return `${name} is ${age} years old`;
// }

// var res = extractor(person);
// console.log(res);




// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15

// function getSum(...arr) {
//     console.log(arr);

//     let sum = 0;

//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];

//     }
//     return sum;
// }

// console.log(getSum(1, 2, 3, 4, 5));




// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”

// function wait() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Success");
//         }, 3000);
//     });
// }

// wait().then((msg) => {
//     console.log(msg);
// });



// // 13. Write a function to find the largest number in an array. (0.5 Grade)
// // • Input Example: [1, 3, 7, 2, 4]
// // • Output Example: 7

// var arr = [1, 3, 7, 2, 4];

// let max = arr[0];

// for (let i = 1; i < arr.length; i++) {
//     if (max < arr[i]) {
//         max = arr[i];
//     }
// }

// console.log(max);



// // 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// // • Input Example: {name: "John", age: 30}
// // • Output Example: ["name", "age"]

// let user = { name: "John", age: 30 };

// function getObjectKeys(obj) {
//     let keys = Object.keys(obj);
//     return keys;
// }

// console.log(getObjectKeys(user));




// // 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// // • Input: "The quick brown fox"
// // • Output: ["The", "quick", "brown", "fox"]

// var str =  "The quick brown fox";
// var res = str.split(" ");
// console.log(res);

//---------------- B. Part 2: Essay Questions --------------------


// 1. forEach is used for looping on arrays , for...of is used for looping on objects , both of them 
//  can't print index or use it , they only use elements of array or properties of objects. 



//  2. 
//  hoisting is putting var,let or const's declaration in a stack without thier initializations 
//  and thier initializations still in thier places in code .

//  Temporal Dead Zone (TDZ) is where let and const declarations can't be accessed untill they 
//  have an initial value and they become out this zone.



//  3. == compares between values , === compares between values and types .



//  4. try-catch :
//  try block excute code and catch block handle this code if an error detected and run it successfully.

//  important in async operations they prevent crash code.



//  5.type conversion is using any method to convert data types and coercion
//   is implicity conversion proccess.