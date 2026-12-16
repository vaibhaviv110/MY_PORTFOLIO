"use strict";
// Employee Array
let employees = [
    { name: "Rahul", salary: 20000 },
    { name: "Priya", salary: 30000 },
    { name: "Amit", salary: 15000 },
    { name: "Neha", salary: 40000 }
];
// Add Employee
function addEmployee() {
    employees.push({ name: "Karan", salary: 25000 });
    document.write("Employee Added :" + employees + "<br>");
}
// Remove Employee
function removeEmployee() {
    employees.pop();
    document.write("Employee Removed:" + employees + "<br>");
}
// Display Employees
function displayEmployees() {
    document.write("Employee Details:<br>");
    employees.forEach(function (emp) {
        document.write(emp.name + " - " + emp.salary + "<br>");
    });
}
// Calculate Bonus
function calculateBonus() {
    let bonus = employees.map(function (emp) {
        return emp.salary * 10 / 100;
    });
    document.write("Employee Bonuses: " + bonus + "<br>");
}
// Search Employee
function searchEmployee() {
    let searchName = "Priya";
    let index = employees.findIndex(function (emp) {
        return emp.name === searchName;
    });
    if (index !== -1) {
        document.write("Employee Found: " + employees[index].name + "<br>");
    }
    else {
        document.write("Employee Not Found<br>");
    }
}
// Find Employees According to Salary
function findSalary() {
    let result = employees.filter(function (emp) {
        return emp.salary >= 20000;
    });
    document.write("Employees with Salary 20000 or More:<br>");
    result.forEach(function (emp) {
        document.write(emp.name + " - " + emp.salary + "<br>");
    });
}
// Check Salary Using Some
function checkSalary() {
    let result = employees.some(function (emp) {
        return emp.salary > 10000;
    });
    if (result) {
        document.write("Yes, Employee Salary is above 35000<br>");
    }
    else {
        document.write("No Employee Salary is above 35000<br>");
    }
}
// Function Calls
addEmployee();
removeEmployee();
displayEmployees();
calculateBonus();
searchEmployee();
findSalary();
checkSalary();
