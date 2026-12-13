/*
     JavaScript variables are containers for data.
*/

/*
     Variables are identified with names called identifiers.
     The rules for constructing names (identifiers) are:
     - Names can contain letters, digits, underscores, and dollar signs.
     - Names must begin with a letter, a $ sign or an underscore (_).
     - Names are case sensitive (X is different from x).
     - Reserved words (JavaScript keywords) cannot be used as names.
*/

/*#####################################################################*/
/* JavaScript Let */

/* Variables declared with let have Block Scope.
Variables declared with let must be Declared before use.
Variables declared with let cannot be Redeclared in the same scope. */

let newname=prompt("Please, enter your name:");
let surname=prompt("And now your surname");
let age=prompt("Enter your age: ")
let minusAge=prompt("How many years do you want to take off your age?")
age-=minusAge;

let variable_js = document.getElementById("variablejs")
variable_js.innerHTML=
"<p> Welcome " + newname + " " + surname + ", " + age + " years old </p>"
/*#####################################################################*/

/* Block Scope */
/* JavaScript had Global Scope and Function Scope.
These two keywords provided Block Scope in JavaScript.
Inside a function all variables declared with var, let or const have Function Scope:*/
function forLet(){
     let x = 1;
     let y = 2
     return x + y;
}

let block_scope = document.getElementById("blockscope")
block_scope.innerHTML=
"<p> Accessing to my function let: " + forLet() + "</p>"

/* With let, redeclaring a variable in the same block is NOT allowed: */
let x = 2  // Allowed
//   let x = 3     Not allowed
{
     let x = 2  // Allowed
     //   let x = 3     Not allowed 
}
/*#####################################################################*/

/* JavaScript Const */

/* A variable defined with the const keyword cannot be reassigned: */
const PI = 3.141592653589793;
PI = 3.14;     // This will give an error
PI = PI + 10;  // This will also give an error

/* JavaScript const variables must be assigned a value when they are declared: */
//  const PI = 3.14159265359;  ->   Correct

/* Always declare a variable with 'const' when you know that the value should not be changed.
Use const when you declare:
- A new Array
- A new Object
- A new Function
- A new RegExp    */
/*#####################################################################*/

/* Constant Arrays */

/* You can change the elements of a constant array: */    
// You can create a constant array:
const cars = ["Saab", "Volvo", "BMW"];

// You can change an element:
cars[0] = "Toyota";

// You can add an element:
cars.push("Audi");

/* But you can NOT reassign the array: */
const cars = ["Saab", "Volvo", "BMW"];

cars = ["Toyota", "Volvo", "Audi"];    // ERROR
/*#####################################################################*/

/* Constant Objects */
/* You can change the properties of a constant object: */
// You can create a const object:
const car = {type:"Fiat", model:"500", color:"white"};

// You can change a property:
car.color = "red";

// You can add a property:
car.owner = "Johnson";

/*But you can NOT reassign the object:*/
const car = {type:"Fiat", model:"500", color:"white"};

car = {type:"Volvo", model:"EX60", color:"red"}    // ERROR
/*#####################################################################*/

     /* A JavaScript variable can hold 8 types of data: */

// String: A text of characters enclosed in quotes
let color = "Yellow";
let lastName = "Johnson";

// Number: A number representing a mathematical value
let length = 16;
let weight = 7.5;
{
// BigInt: A number representing a large integer
let x = 1234567890123456789012345n;
let y = BigInt("1234567890123456789012345");
}
{
// Boolean: A data type representing true or false
let x = true;
let y = false;
}
// Object: A collection of key-value pairs of data
const person = {firstName:"John", lastName:"Doe"};

// Array object
const cars = ["Saab", "Volvo", "BMW"];

// Date object
const date = new Date("2022-03-25");
{
// Undefined: A primitive variable with no assigned value
let x;
let y;
}
{
// Null: A primitive value representing object absence
let x = null;
let y = null;
}
{
// Symbol: A unique and primitive identifier
const x = Symbol();
const y = Symbol();
}
/* 
     Source information w3schools.com
*/