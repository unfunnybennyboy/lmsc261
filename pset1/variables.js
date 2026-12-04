/*
let yourName = "British Ben"; 
let nameLength = yourName.length;
print(nameLength + 10);
*/

/*
// Numbers!
let num1 = 10;
let num2 = 20;

print(num1 + num2);
print(num1-num2);
print(num1 * num2);
print(num1 / num2);
print(num1 ** num2);
*/

/*
// Boolean
let teddyMonth = "April"; // string
let teddyAge = 20;
let benAge = 20;

let isTeddySameAgeAsBen = teddyAge === benAge; //boolean
print(isTeddySameAgeAsBen);

let isSophiaScared = true; // boolean
let sophiasMessage = isSophiaScared ? "AGHHHHHHHHHHH" : "Ah";
print(sophiasMessage);

let semester = prompt("what's your semester?"); // number
let isScaredOfGraduation = semester >7; // boolean
let message = isScaredOfGraduation ? "Are you ready for unemployment?" : "Practice your fucking scales"; // is = selector
print(message); // function
*/

/*
const tooLateForBooking = 11;
let month = prompt("What is the current month?");
let isTooExpensive = month >= tooLateForBooking;

let itemToBuy = isTooExpensive ? "Violin time" : "I'm going home";
print(itemToBuy);
*/

// Arrays - storing values in a sequential order

let workouts = [];
workouts.push(prompt("what's the workout?"));
workouts.push(prompt("what's the workout?"));
workouts.push(prompt("what's the workout?"));
workouts.push(prompt("what's the workout?"));

let index = (Math.floor(Math.random() * 4));
print(workouts[index]);

let randomNumber = Math.random();
print(Math.random);