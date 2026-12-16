
let marks: number[] = [70, 85, 30, 90, 45];

function addMarks(): void {
    marks.push(80);
    document.write("Mark added successfully:" + marks + "<br>");
}

function removeMarks(): void {
    marks.pop();
    document.write("Last mark removed:" + marks + "<br>");
}

function displayMarks(): void {
    document.write("<br>All Marks: ");

    marks.forEach((mark) => {
        document.write(mark + " ");
    });
    document.write("<br>");
}

function calculateTotal(): number {
    let total = 0;
    marks.forEach((mark) => {
        total = total + mark;
    });
    return total;
}

function calculateAverage(): number {
    if (marks.length === 0) {
        return 0;
    }
    return calculateTotal() / marks.length;
}

function passedMarks(): void {
    let passed = marks.filter((mark) => mark >= 35);
    document.write("<br>Passed Marks: " + passed);
}

function failedMarks(): void {
    let failed = marks.filter((mark) => mark < 35);
    document.write("<br>Failed Marks: " + failed);
}

function searchMarks(mark: number): void {
    if (marks.includes(mark)) {
        document.write("<br>Mark Found: " + mark);
    } else {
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
