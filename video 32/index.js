// let numbers = [2, 4, 6, 8, 10];

// numbers.forEach(intoTwo);

// function intoTwo(number){
//     console.log(number * 2);
// }

// example 2


// let fruits = ["Apple", "Mango", "Banana"];

// fruits.forEach(display);

// function display(element, index){
  
//     console.log(`${index}  ${element}`)
// }

// example 3

// let marks = [55, 82, 39, 91, 67];

// // Student 1: Fail - 55

// marks.forEach(checkResults);

// function checkResults(number, index){
//     if(number < 60)
//     console.log(`Student ${index + 1}: Fail - ${number}`);

//         if(number >= 60)
//     console.log(`Student ${index + 1}: Pass - ${number}`);
// }

//example 4
// let students = [
//     { name: "Akshay", marks: 78 },
//     { name: "Rahul", marks: 45 },
//     { name: "Aman", marks: 91 },
//     { name: "Riya", marks: 58 }
// ];

// let total = 0;

// students.forEach(checkStudent);

// function checkStudent(student, index) {
   
//   Student 1: Akshay - 78 - Pass
    
//          if(student.marks >= 60){
//      console.log(`Student ${index + 1}:${student.name} - ${student.marks} - Pass`);
//          }
//     else{
//      console.log(`Student ${index + 1}:${student.name} - ${student.marks} - Fail`);
//      }
  
//    total += student.marks;
   
// }

// let average = total / students.length;
// console.log(`Average: ${average}`);

//example 5 Student 1: Akshay - Average: 76.33 - Pass
// let students = [
//     { name: "Akshay", marks: [78, 82, 69] },
//     { name: "Rahul", marks: [45, 50, 55] },
//     { name: "Aman", marks: [91, 88, 95] },
//     { name: "Riya", marks: [58, 65, 62] }
// ];

// students.forEach(displayResult);

// function displayResult(student, index){
//     let total = 0;
    
//     student.marks.forEach(totalMarks);
//     function totalMarks(mark){
// total += mark;
//     }
//     let average = total / student.marks.length;
//      if(average >= 60){
//      console.log(`Student ${index + 1}:${student.name} - Average: ${average.toFixed(2)} - Pass`);
//          }
//     else{
//      console.log(`Student ${index + 1}:${student.name} - Average: ${average.toFixed(2)} - Fail`);
//      }
// }

//example 6
// Your task:
// - Use forEach() to calculate each student's average.
// - Print each student's result.
// - Count how many students passed.
// - Count how many students failed.
// - Find the student with the highest average.
// - After the loop, print the summary.
// Expected style:
// Student 1: Akshay - Average: 76.33 - Pass
// Student 2: Rahul - Average: 50.00 - Fail
// Student 3: Aman - Average: 91.33 - Pass
// Student 4: Riya - Average: 61.67 - Pass

// Passed: 3
// Failed: 1
// Top Student: Aman - 91.33

// let students = [
//     { name: "Akshay", marks: [78, 82, 69] },
//     { name: "Rahul", marks: [45, 50, 55] },
//     { name: "Aman", marks: [91, 88, 95] },
//     { name: "Riya", marks: [58, 65, 62] }
// ];

// let passed = 0;
// let totalStudentsFailed = 0;
// let topStudent = "";
// let highestAverage = 0;
// students.forEach(displayData);

// function displayData(student, index) {
//     let total = 0;
//     student.marks.forEach(eachAverage);
//     function eachAverage(mark) {
//         total += mark;
//     }
//     let average = total / student.marks.length;
//     average = average.toFixed(2);

//     if (average > highestAverage) {
//         highestAverage = average;
//         topStudent = student.name;
//     }

//     if (average <= 60) {
//         console.log(`Student ${index + 1}: ${student.name} - Average: ${average} - Fail`);
//         totalStudentsFailed++;
//     }
//     else {
//         console.log(`Student ${index + 1}: ${student.name} - Average: ${average} - Pass`);
//         passed++;
//     }

// }
// console.log(`Passed: ${passed}`);
// console.log(`Failed: ${totalStudentsFailed}`);
// console.log(`Top Student: ${topStudent} - ${highestAverage}`);

//example 7
// Your task is to calculate, for every month:
// 1. Total sales
// 2. Average sales
// 3. Whether sales increased or decreased compared with the previous month
// 4. The next month's name
// 5. How many months improved compared with the previous month
// 6. Which month had the highest total sales
// 7. Overall sales of all months combined
// 4. April
// Total: 6300
// Average: 2100.00
// Previous: Increased by 2100
// Next: No next month

// Improved Months: 2
// Best Month: April - 6300
// Overall Sales: 19400


let months = [
    { month: "January", sales: [1200, 1500, 1100] },
    { month: "February", sales: [1700, 1600, 1800] },
    { month: "March", sales: [1400, 1300, 1500] },
    { month: "April", sales: [2000, 2200, 2100] }
];

let overallSales = 0;
let improvedMonths = 0;

let bestMonth = "";
let highestSales = 0;

let output = document.getElementById("output");

months.forEach(analyzeMonth);

function analyzeMonth(element, index, array) {

    let total = 0;

    element.sales.forEach(function(sale) {
        total += sale;
    });

    let average = total / element.sales.length;

    overallSales += total;


    // Best month
    if (total > highestSales) {
        highestSales = total;
        bestMonth = element.month;
    }


    // Previous month comparison
    let comparison;

    if (index === 0) {
        comparison = "No previous month";
    } else {

        let previousMonth = array[index - 1];

        let previousTotal = 0;

        previousMonth.sales.forEach(function(sale) {
            previousTotal += sale;
        });

        if (total > previousTotal) {

            comparison = `Increased by ${total - previousTotal}`;
            improvedMonths++;

        } else if (total < previousTotal) {

            comparison = `Decreased by ${previousTotal - total}`;

        } else {
            comparison = "No change";
        }
    }


    // Next month
    let nextMonth;

    if (index < array.length - 1) {
        nextMonth = array[index + 1].month;
    } else {
        nextMonth = "No next month";
    }


    // Show current month on webpage
    output.innerHTML += `
        <h2>${index + 1}. ${element.month}</h2>

        <p>Total: ${total}</p>
        <p>Average: ${average.toFixed(2)}</p>
        <p>Previous: ${comparison}</p>
        <p>Next: ${nextMonth}</p>

        <hr>
    `;
}


// Show final summary
output.innerHTML += `
    <h2>Summary</h2>

    <p>Improved Months: ${improvedMonths}</p>
    <p>Best Month: ${bestMonth} - ${highestSales}</p>
    <p>Overall Sales: ${overallSales}</p>
`;