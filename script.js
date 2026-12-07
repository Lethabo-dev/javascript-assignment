// Question 1: Control Flow & Conditional Logic

console.log("QUESTION 1");

let score = 85;
let grade;

switch (true) {
    case score >= 90 && score <= 100:
        grade = "A";
        break;

    case score >= 80 && score < 90:
        grade = "B";
        break;

    case score >= 70 && score < 80:
        grade = "C";
        break;

    case score >= 60 && score < 70:
        grade = "D";
        break;

    case score >= 0 && score < 60:
        grade = "F";
        break;

    default:
        grade = "Invalid score";
}

console.log("Score:", score);
console.log("Grade:", grade);

// Ternary operator
let result = score < 0 || score > 100
    ? "Invalid score"
    : score >= 60 ? "Passed" : "Failed";

console.log("Result:", result);
// Question 2: Type Conversion, Truthy & Falsy Values

console.log("\nQUESTION 2");

// Convert a string into a number
let stringInput = "25";
let numberInput = Number(stringInput);

console.log("Original value:", stringInput);
console.log("Original type:", typeof stringInput);
console.log("Converted value:", numberInput);
console.log("Converted type:", typeof numberInput);

// Test truthy and falsy values
let values = [0, "", "hello", null, undefined, NaN];

for (let value of values) {
    if (value) {
        console.log(`"${value}" is Truthy`);
    } else {
        console.log(`"${value}" is Falsy`);
    }
}
// Question 3: Functions & Logical Operators

console.log("\nQUESTION 3");

function greetingBot(name, isMorning) {
    return (isMorning && `Good morning, ${name}!`)
        || `Hello, ${name}!`;
}

// Test the function with different inputs
console.log(greetingBot("Lethabo", true));
console.log(greetingBot("Kago", false));
console.log(greetingBot("Sarah", true));
console.log(greetingBot("John", false));
// Question 4: Objects & Methods

console.log("\nQUESTION 4");

// Create a social media post object
let post = {
    username: "Lethabo",
    caption: "Learning JavaScript and building my skills!",
    likes: 10,
    comments: ["Great post!", "Keep it up!"],

    addLike() {
        this.likes++;
    }
};

// Display original likes
console.log("Original likes:", post.likes);

// Increase likes
post.addLike();

console.log("Updated likes:", post.likes);

// Object destructuring
const { username, caption } = post;

console.log("Username:", username);
console.log("Caption:", caption);
console.log("Comments:", post.comments);
// Question 5: Loops, Spread Operator & Pattern Printing

console.log("\nQUESTION 5");

// Part A: Merge arrays using the spread operator
let array1 = [1, 2, 3, 4, 5];
let array2 = [6, 7, 8, 9, 10];

let combinedArray = [...array1, ...array2];

console.log("Combined Array:", combinedArray);

// Part B: Print a pyramid pattern using a for loop
console.log("\nPyramid Pattern:");

let rows = 5;

for (let i = 1; i <= rows; i++) {
    let spaces = " ".repeat(rows - i);
    let stars = "* ".repeat(i);

    console.log(spaces + stars);
}

// Part C: Countdown using a while loop
console.log("\nCountdown:");

let count = 10;

while (count >= 1) {
    console.log(count);
    count--;
}