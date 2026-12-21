// Question 1

var childrens = [];
document.write(childrens)

// Question 2

var student = new Array()
document.write(student)

// Question 3

var names = ["Ali", "Ahmed", "Shaheer", "Usman"]
document.write(names)
document.write("<hr>")

//Question 4
var numbers = [10, 20, 30, 40, 50];
document.write(numbers)
document.write("<hr>")

//Question 5
var status = [true, false];
document.write(status)
document.write("<hr>")

//Question 6
var mixed = ["Shaheer", 13, true, 50.5];
document.write(mixed);

//Question 7
var qualifications = ["SSC <br>","HSC <br>","BCS <br>","BS <br>","BCOM <br>","MS <br>","M. Phil. <br>","PhD <br>"];

document.write("<h2>Qualifications:</h2>")
document.write(qualifications)

document.write("<hr>")
//Questoin 8

var students = ["Michael", "John", "Tony"]

var scores = [320, 230, 480]

for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / 500) * 100
    document.write(
        "Score of " + students[i] +
        " is " + scores[i] +
        ". Percentage: " + percentage + "%<br>"
    )
}
document.write("<hr>")
//Question 9()
var colors = ["Red", "Green", "Blue"]
document.write(colors + "<br>")

alert("Current color you has " + colors)

var colorUnshift = prompt("Enter a color to add at the beginning:")
colors.unshift(colorUnshift)
alert("Now you have these colors " + colors)
document.write("After Updating: " + colors + "<br>")

var colorPush = prompt("Enter a color to add at the end:")
colors.push(colorPush)
alert("Now you have these colors " + colors)
document.write("After Updating: " + colors + "<br>")

colors.unshift("Black", "White")
document.write("After adding two colors by unshift ")
document.write(colors + "<br>")

colors.shift();
document.write("After deleting one color by unshift ")
document.write(colors + "<br>")

colors.pop();
document.write("After deleting one color by pop ")
document.write(colors + "<br>")

var index = +prompt("Enter index:")
var colorFromUser = prompt("Enter color name:")
colors.splice(index, 0, colorFromUser)
alert("Now your colors are: " + colors)
document.write(colors + "<br>")

//Question 10

var scores = [100, 239 , 70 , 480]
var sortedArray = scores.sort()
document.write("Without sorted array: " + scores + "<br>")
document.write("Without sorted array: " + sortedArray)
document.write('<hr>')

// Question 11

var cities = [
    "Karachi",
    "Lahore",
    "Islamabad",
    "Quetta",
    "Peshawar"
];

var selectedCities = cities.slice(2, 4);

document.write("Cities list:<br>")
document.write(cities + "<br><br>")
document.write("Selected cities list:<br>")
document.write(selectedCities)

document.write("<hr>")

var arr = ["This ", " is ", " my ", " cat"];
var result = arr.join("");
document.write("Array: " + arr + "<br>");
document.write("String: " + result);

document.write("<hr>")

var manufacturers = [
    "Apple",
    "Samsung",
    "Motorola",
    "Nokia",
    "Sony",
    "Haier"
];

document.write("<select>");

document.write("<option>" + manufacturers[0] + "</option>");
document.write("<option>" + manufacturers[1] + "</option>");
document.write("<option>" + manufacturers[2] + "</option>");
document.write("<option>" + manufacturers[3] + "</option>");
document.write("<option>" + manufacturers[4] + "</option>");
document.write("<option>" + manufacturers[5] + "</option>");

document.write("</select>");

document.write("<hr>")
