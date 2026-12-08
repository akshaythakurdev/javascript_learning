// callback = a function that is passed as an argument
//                    to another function.

//                    used to handle asynchronous operations:
//                    1. Reading a file
//                    2. Network requests
//                    3. Interacting with databases

//                    "Hey, when you're done, call this next."

//////////Example 1/////////
// let arr = ["Akshay", "Thakur", 25, "IT"];

// function processData(callback) {
//     callback(...arr);
// }

// function display(...data) {
//     document.getElementById("myH1").textContent = data.join(" ");
// }
// processData(display);


// function getUser(callback){
//     let user = "Akshay";
//     callback(user);
// }

// function loginMessage(user){
// console.log(`Hi ${user} , Welcome!`);
// }

/////////////Example 2//////////////////
// getUser(loginMessage);

// It should:
// 1. Calculate the total marks.
// 2. Calculate the average.
// 3. Pass the average to the callback.
// 4. Create a callback function called showResult().
// 5. showResult() should display:
// Akshay
// Average: 78
// Result: Pass
// Grade: B


// let student = "Akshay";
// let marks = [78, 85, 62, 91, 74];

// function calculateResult(marks, callback){
// let total = 0;
// for(let i = 0; i < marks.length; i++){
// total += marks[i];
// }
// const average = total/marks.length;

// callback(average);
// }

// function showResult(average){
//    let grade;
//    let result;
//     if (average >= 90) { grade = "A";}
//     else if(average >= 75){ grade = "B";}
//     else if(average >= 60){ grade = "C";} 
//     else { grade = "F";}


//          if(average >= 60){
//         result = "Pass"
//     }else {
//         result = "Fail"
//     }
//     console.log(`
//         Name:${student} \n
//         Average: ${average} \n
//         Results: ${result} \n
//         Grade: ${grade}
//         `);

// }
// calculateResult(marks, showResult);

// Example 3

// Easy: calculator with add, subtract, multiply callbacks.

// function calculate(a, b, callback) {
// return callback(a, b);
// }

// function add(a, b) {
//    return a + b;
// }

// function subtract(a, b) {
//     return a-b;
// }

// function multiply(a, b) {
//     return a*b;
// }

// console.log(calculate(10, 5, add));
// console.log(calculate(10, 5, subtract));
// console.log(calculate(10, 5, multiply));

//example 4
// Medium: user validation — if username is valid, call a success callback; otherwise call a failure callback.

// let username = "akshay";
// console.log(username.length);
// function validateUser(username, successCallback, failureCallback){
// if(username.length >= 4 ){
//     successCallback(username)
// }
// else{
//     failureCallback(username)
// }
// }
// function loginSuccess(username) {
//     console.log(`Welcome ${username}!`);
// }

// function loginFailed(username) {
//     console.log(`${username} is too short.`);
// }

// validateUser(username, loginSuccess, loginFailed);

//Example 5


// Harder: simulate loading data with setTimeout() and call a callback after the data is ready.
let user = {
    name: "akshay",
    age:25,
    role: "JS Dev"
};
function getUserData(callback) {
    console.log("Loading user data...");
setTimeout(() => {
    callback(user);
}, 2000);
    // After 2 seconds:
    // create a user object
    // then call the callback and pass the user
}

function displayUser(user) {
    console.log(`Name: ${user.name}`);
    console.log(`Age: ${user.age}`);
    console.log(`Role: ${user.role}`);
}

getUserData(displayUser);