"use strict";
let marks = [70, 85, 30, 90, 45];
function addMarks() {
    marks.push(80);
    document.write("Mark added successfully:" + marks + "<br>");
}
function removeMarks() {
    marks.pop();
    document.write("Last mark removed:" + marks + "<br>");
}
function displayMarks() {
    document.write("<br>All Marks: ");
    marks.forEach((mark) => {
        document.write(mark + " ");
    });
    document.write("<br>");
}
function calculateTotal() {
    let total = 0;
    marks.forEach((mark) => {
        total = total + mark;
    });
    return total;
}
function calculateAverage() {
    if (marks.length === 0) {
        return 0;
    }
    return calculateTotal() / marks.length;
}
function passedMarks() {
    let passed = marks.filter((mark) => mark >= 35);
    document.write("<br>Passed Marks: " + passed);
}
function failedMarks() {
    let failed = marks.filter((mark) => mark < 35);
    document.write("<br>Failed Marks: " + failed);
}
function searchMarks(mark) {
    if (marks.includes(mark)) {
        document.write("<br>Mark Found: " + mark);
    }
    else {
        document.write("<br>Mark Not Found");
    }
}
addMarks();
removeMarks();
displayMarks();
document.write("<br>Total: " + calculateTotal());
document.write("<br>Average: " + calculateAverage());
passedMarks();
failedMarks();
searchMarks(85);
