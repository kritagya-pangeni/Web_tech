// //multiplication table using js 


// function multiplicationTable(num) {
//     for (let i = 1; i <= 10; i++) {
//         document.write(num + " x " + i + " = " + (num * i) + "<br>");
//     }
// }
// number=prompt("Enter a number to generate its multiplication table:");
// multiplicationTable(number);


//string sand its methods

let str = "Hello World";
let text = "JavaScript is Awesome";

 document.write(str.length + "<br>");

 document.write(str.toUpperCase() + "<br>" );

 document.write(str.toLowerCase() + "<br>");

 document.write(str.charAt(1) + "<br>");

 document.write(str.at(-1) + "<br>");

 document.write(str.indexOf("World") + "<br>");

let s = "apple banana apple";
 document.write(s.lastIndexOf("apple") + "<br>");

 document.write(str.includes("Hello") + "<br>");

 document.write(str.startsWith("Hello") + "<br>");

 document.write(str.endsWith("World") + "<br>");

 document.write(str.slice(0, 5) + "<br>");

 document.write(str.substring(6, 11) + "<br>");

 document.write(str.replace("World", "JS") + "<br>" );

let fruits = "apple apple apple";
 document.write(fruits.replaceAll("apple", "mango") + "<br>");

 document.write(str.split(" "));

let name = "   Arjun   ";
 document.write(name.trim()+"<br>");

 document.write(name.trimStart()+"<br>");

 document.write(name.trimEnd()+"<br>");

 document.write("Hello".concat(" ", "World")+"<br>");

 document.write("Hi ".repeat(3)+"<br>");

 document.write("7".padStart(3, "0")+"<br>");

 document.write("7".padEnd(3, "0")+"<br>");

 document.write(str.search("World")+"<br>");

 document.write("abc123".match(/[0-9]+/)+"<br>");

document.write("apple".localeCompare("banana")+"<br>");

 document.write(str.valueOf()+"<br>");

 document.write(str.toString()+"<br>");