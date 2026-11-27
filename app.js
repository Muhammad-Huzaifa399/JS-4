// Chp 9 to 11
// q1
// let city = prompt("Enter your city");

// if (city === "karachi") {
//     console.log("Welcome to city of lights");
// }else{
//     console.log("welcome");
// }

// q2
// let gender = prompt("Enter your gender");

// if (gender === "male") {
//     console.log("Good Morning Sir");
// } else if (gender === "female") {
//     console.log("Good Morning Ma'am");
// }

// q3
// let trafficSignal = prompt("Enter a color of road traffic signal");

// if (trafficSignal === "Red") {
//     console.log("Must Stop");
// }else if (trafficSignal === "Yellow") {
//     console.log("Ready to move");
// }else if (trafficSignal === "Green") {
//     console.log("Move now");
// } else {
//     console.log("Traffic signal color are: Red, Yellow, Green");
// }

// q4
// let remainFuel = prompt("Enter a remaining fuel in car (in liters)");

// if (remainFuel <= "0.25liters") {
//     console.log("Please refill the fuel in your car");
// }else {
//     console.log("you need to refill it when it's 0.25liters");
// }

// q5
// // a
// var a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }
// // q5-a is working


// // b
// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }
// // q5-b isn't working

// // c
// var c = 12 ;
// if (c++ == 13) {
//     alert("condition 1 is true");
// }
// if (c === 13) {
//     alert("condition 2 is true");
// }
// if (++c < 14) {
//     alert("condition 3 is true");
// }
// if(c === 14) {
//     alert("condition 4 is true");
// }
// // q5-c isn't working

// // d
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
// alert("The cost equals");
// }
// // q5-d is working

// // e
// if (true) {
// alert("True");
// }
// if (false) {
// alert("False"); }
// // q5-e is working

// // f
// if("car" < "cat"){
// alert("car is smaller than cat");
// }
// // q5-f is working

// q6
// let sub1 = +prompt("Enter the maths marks out of 100");
// let sub2 = +prompt("Enter the english marks out of 100");
// let sub3 = +prompt("Enter the computer marks out of 100");

// let total = sub1 + sub2 + sub3;
// let percentage = (total /300) * 100;

// if (percentage>=80) {
//     console.log("Marks Sheet  \nTotal marks: 300 \nMarks obtained: "+total+ "\nPercentage: "+percentage+"% \nGrade: A-One \nRemarks: Excellent");
// }else if (percentage>=70) {
//     console.log("Marks Sheet  \nTotal marks: 300 \nMarks obtained: "+total+ "\nPercentage: "+percentage+"% \nGrade: A \nRemarks: Good");
// }else if (percentage>=60) {
//     console.log("Marks Sheet  \nTotal marks: 300 \nMarks obtained: "+total+ "\nPercentage: "+percentage+"% \nGrade: B \nRemarks: You need to improve");
// }else if (percentage<60) {
//     console.log("Marks Sheet  \nTotal marks: 300 \nMarks obtained: "+total+ "\nPercentage: "+percentage+"% \nGrade: Fail \nRemarks: Sorry");
// }

// q7
// let secret = 5;
// let input = +prompt("guess the secret number");

// if (secret === input) {
//     console.log("Bingo! Correct answer");
// }else if (input <= 10 && input >=1 ) {
//     console.log("Close enough to the correct answer");    
// }else {
//     console.log("your are not even close enough");
// }

// q8
// let input = +prompt("Enter a number");
// let division = input % 3;

// if (division === 0) {
//     console.log("this is divisible by 3");
// }else {
//     console.log("This isn't divisible by 3");
// }

// q9
// let number = +prompt("enter a number");
// let evenNumber = number%2;

// if (evenNumber === 0) {
//     console.log("This is an even number");
// }else {
//     console.log("This is an odd number");
// }

// q10
// let weather = +prompt("Enter a Temperature in Celcius")

// if (weather>40) {
//     console.log("It is too hot outside");
// }else if (weather>30) {
//     console.log("The Weather today is Normal");
// }else if (weather>20) {
//     console.log("Today's Weather is cool");
// }else {
//     if (weather>10) {
//     console.log("OMG! Today's weather is so Cool");
//     }
// }

// q11
// let num1 = +prompt("enter a first number");
// let num2 = +prompt("enter a second number");
// let operator = prompt("enter the operation (+, -, *, /, %)")

// if (operator === "+") {
//     let result = num1 + num2;
//     console.log(result);
// }else if (operator === "-") {
//     let result = num1 - num2;
//     console.log(result);
// }else if (operator === "*") {
//     let result = num1 * num2;
//     console.log(result);
// }else if (operator === "/") {
//     let result = num1 / num2;
//     console.log(result);
// }else if (operator === "%") {
//     let result = num1 % num2;
//     console.log(result);
// }else{
//     console.log("enter properly");
// }