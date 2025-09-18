//   chapter 23 to 30
// // Q1                
//  var city = "Hyderabad";
// var newCity = city.replace("Hyder", "Islam");
// console.log(newCity); // Islamabad

// Q2
// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var newMessage = message.replace(/and/g, "&");
// console.log(newMessage);

// // Q3
// var str = "472";
// var num = Number(str);
// console.log("Value: " + num + "<br>Type: " + typeof(num));

// Q4
// var input = prompt("Enter text:");
// console.log(input.toUpperCase());

// Q5
// var input = prompt("Enter text:");
// var titleCase = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
// console.log(titleCase);

// Q6
// var num = 35.36;
// var str = num.toString().replace(".", "");
// console.log(str); 

// Q7
// var university = "University of Karachi";
// var arr = university.split("");
// for (var i = 0; i < arr.length; i++) {
//     console.log(arr[i] + "<br>");
// }
// Q8
// var input = prompt("Enter text:");
// document.write("Last character: " + input.charAt(input.length - 1));

// Q9
// var text = "The quick brown fox jumps over the lazy dog";
// var matches = text.toLowerCase().match(/the/g).length;
// document.write("Occurrences of 'the': " + matches);

// Q10
// var num = +prompt("Enter a negative floating point number:");
// console.log("Number:", num);
// console.log("Round off:", Math.round(num));
// console.log("Floor:", Math.floor(num));
// console.log("Ceil:", Math.ceil(num));

// Q11
// var num = +prompt("Enter a number:");
// document.write("The absolute value of " + num + " is " + Math.abs(num));

// Q12
// var dice = Math.floor(Math.random() * 6) + 1;
// console.log("Dice value: " + dice);

// Q13
// var headUsername = prompt("Enter a headUsername")
// var tailUsername = prompt("Enter a tailUsername")

// var toss = Math.floor(Math.random() * 2);
// if (toss === 0) {
//     console.log("umer");
// } else {
//     console.log("uzair");
// }