

let numbers: number[] = [10, 15, 20, 25, 30];
document.write("Totle Numbers:"+numbers+"<br>");

// Add Number
function addNumber(num: number): void {
    numbers.push(num);
    document.write("Number Added: " + numbers + "<br>");
}

// Remove Number
function removeNumber(): void {
    numbers.pop();
    document.write("Last Number Removed<br>");
    document.write("Updated Numbers: " + numbers + "<br>");
}

// Display Numbers
function displayNumbers(): void {
    document.write("All Numbers:<br>");
    numbers.forEach((num) => {
        document.write(num + "<br>");
    });
}

// Even Numbers
function evenNumbers(): void {
    let even = numbers.filter((num) => {
        return num % 2 === 0;
    });

    document.write("<br>Even Numbers: " + even + "<br>");
}

// Odd Numbers
function oddNumbers(): void {
    let odd = numbers.filter((num) => {
        return num % 2 !== 0;
    });

    document.write("<br>Odd Numbers: " + odd + "<br>");
}

// Square Numbers
function squareNumbers(): void {
    let square = numbers.map((num) => {
        return num * num;
    });

    document.write("<br>Square Numbers: " + square + "<br>");
}

// Search Number
function searchNumber(num: number): void {
    if (numbers.includes(num)) {
        document.write("<br>Number Found: " + num + "<br>");
    } else {
        document.write("<br>Number Not Found<br>");
    }
}

// Check Positive Numbers
function checkPositive(): void {
    let result = numbers.every((num) => {
        return num > 0;
    });

    document.write("<br>All Numbers Are Positive: " + result + "<br>");
}

// Check Negative Numbers
function checkNegative(): void {
    let result = numbers.some((num) => {
        return num < 0;
    });

    document.write("<br>Any Negative Number: " + result + "<br>");
}

// Function Calls
addNumber(40);

displayNumbers();
evenNumbers();
oddNumbers();
squareNumbers();

searchNumber(20);
checkPositive();
checkNegative();
