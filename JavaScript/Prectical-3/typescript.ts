
let cart: string[] = ["Laptop", "Pen","Computer","Book"];
let bill: number = 0;

document.write("All Products:"+ cart +"<hr>")

// Add Product
function addProduct(): void {
    cart.push("Mobile");
    bill = bill + 1100;
    document.write("Product Added: " + cart + "<br>"+"<hr>");
}

// Remove Product
function removeProduct(): void {
    cart.pop();
    document.write("Product Removed: " + cart + "<br>"+"<hr>");
}

// Display Product
function displayProduct(): void {
    document.write("Cart: " + cart + "<br>"+"<hr>");
}

// Search Product
function searchProduct(): void {
    let result = cart.includes("Mobile");
    document.write("Search:" + result+"<br>"+"<hr>");
}

// Delete Specific Product
function deleteProduct(): void {
    cart.splice(1, 1);
    document.write("Deleted Product:"+cart+"<br>"+"<hr>");
}

// Total Bill
function totalBill(): void {
    document.write("Total Bill: " + bill + "<br>"+"<hr>");
}

// Menu
function Products(choice: number): void {
    switch (choice) {
        case 1:
            addProduct();
            break;

        case 2:
            removeProduct();
            break;

        case 3:
            displayProduct();
            break;

        case 4:
            searchProduct();
            break;

        case 5:
            deleteProduct();
            break;

        case 6:
            totalBill();
            break;

        default:
            document.write("Invalid Choice<br>");
    }
}

// Function Calls
Products(1);
Products(2);
Products(3);
Products(4);
Products(5);
Products(6);
