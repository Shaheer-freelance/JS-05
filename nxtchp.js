debugger
// Question 01
var emptyMultiDimensionalArray = [
    []
]

// Question 02
var matrics = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
document.write("<h3> Question 2 </h3> <br>")
document.write(matrics[0] , "<br>")
document.write(matrics[1] , "<br>")
document.write(matrics[2])

document.write("<hr>")

// Question 03

for(i = 0 ; i <= 10 ; i++){
    document.write(i , "<br>")
}

document.write("<hr>")

// Question 04

var tableNum = +prompt("Enter the num you want table of: ")
var tableLength = +prompt("Enter the num of length from where to where you want table of: ")

for(i = 1 ; i <= tableLength ; i++){
    document.write(tableNum + " X " + i + " = " + (tableNum*i) , "<br>")
}

document.write("<hr>")

// Question 05

var fruits = ["apple", "banana", "mango", "orange", "strawberry"]
var fruitsLength = fruits.length;

for(i = 0; i < fruitsLength; i++){
    document.write(fruits[i], "<br>");
}
document.write("<br>")
for(i = 0; i < fruitsLength; i++){
    document.write("Element at index " + i + " is " + fruits[i] ,"<br>")
}
document.write("<hr>")

document.write("<h3>Counting:</h3>");

for (var i = 1; i <= 15; i++) {
    document.write(i + ", ");
}
document.write("<h3>Reverse Counting:</h3>");
for (var i = 10; i >= 1; i--) {
    document.write(i + ", ");
}
document.write("<h3>Even:</h3>");
for (var i = 0; i <= 20; i += 2) {
    document.write(i + ", ");
}
document.write("<h3>Odd:</h3>");

for (var i = 1; i <= 19; i += 2) {
    document.write(i + ", ");
}
document.write("<h3>Series:</h3>");
for (var i = 2; i <= 20; i += 2) {
    document.write(i + "k, ");
}
document.write("<hr>")
// Question 7

var items = ["cake", "applepie", "cookie", "chips", "patties"];
var order = prompt("Welcome to ABC Bakery. What do you want to order?");
var found = false;
for (var i = 0; i < items.length; i++) {
    if (order.toLowerCase() === items[i]) {
        document.write(order + " is available at index " + i + " in our bakery");
        found = true;
        break;
    }
}
if (found === false) {
    document.write("We are sorry. " + order + " is not available in our bakery");
}
document.write("<hr>")

// // Question 8
// var a = [24, 53, 78, 91, 12];
// b = numbers.sort();
// c = b.Reverse()
// document.write(c[0]);

// // Question 9
// var a = [24, 53, 78, 91, 12];
// b = numbers.sort();
// c = b.Reverse()
// document.write(c[0]);

// I don't understand

// document.write("<hr>")

// Question 10

for (var i = 5; i <= 100; i += 5) {
    document.write(i + ", ");
}