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

/*  */