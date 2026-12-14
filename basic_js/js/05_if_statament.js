/* The JavaScript if Statement */

/* Use the JavaScript if statement to execute a block of code when a condition is true. */
// if (condition){
//     //  block of code to be executed if the condition is true
// }
/* Note that if is in lowercase letters. Uppercase letters (If or IF) will generate a JavaScript error. */
//--------------------------------------------------------------//
let age = 17
if (age >= 18){
    youCan = "You can drive!"
}
else{
    youCan="You can Not drive!"
}
//- Use the else statement to specify a block of code to be executed if a condition is false.
//-------------------------------------------------------------//
let test_drive = document.getElementById("testDrive")
test_drive.innerHTML=
"<p> You have "+ age +" age old. " + youCan + "</p>"

//-------------------------------------------------------------//

/* Nested if */
/* You can use an if statement inside another if statement: */
let age1 = 15;
let country = "USA";
let text = "You can Not drive!";

if (country == "USA") {
    if (age1 >= 16) {
        text = "You can drive!";
    }
}
let nested_if = document.getElementById("neftedIf")
nested_if.innerHTML=
"<p> You are from " + country + " and have "+ age1 +" age old. " + text + "</p>"
//-------------------------------------------------------------//

/* The else if Statement */
/* Use the else if statement to specify a new condition if the first is false. */
let time = 22

if (time < 10) {
    greeting = "Good morning";
} else if (time < 20) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}
let else_if = document.getElementById("elseIf")
else_if.innerHTML=
"<p> It's " + time + " o'clock. " + greeting + "</p>"
//-------------------------------------------------------------//

/* The JavaScript Ternary Operator */
/* The conditional operator is a shorthand for writing conditional if...else statements. It is called a ternary operator because it takes three operands. (condition) ? expression1 : expression2 */

/*
-----------------------------------------------------------------------
 Parameter	|  Description
-----------------------------------------------------------------------
condition	|  Required. The condition to be tested.
            |  An expression that evaluates to true or false.
-----------------------------------------------------------------------
    ?	    |  Required.
            |  The operator separating the condition from the expressions.
-----------------------------------------------------------------------
expression1	|  Required.
            |  The value to return if the condition is true.
-----------------------------------------------------------------------
    :	    |  Required. The operator separating the expressions.
-----------------------------------------------------------------------
expression2	|  Required.
            |  The value to return if the condition is false.
-----------------------------------------------------------------------
*/
//-------------------------------------------------------------------//

/* Switch Control Flow */
/* Based on a condition, switch selects one or more code blocks to be executed.
- switch executes the code blocks that match an expression.
- switch is often used as a more readable alternative to many if...else if...else      - statements, especially when dealing with multiple possible values. */

let day
let date = 3
switch (date){
    case 0:
        day = "Sunday"
        break  
        case 1:
        day = "Monday"
        break  
    case 2:
        day = "Tuesday"
        break    
    case 3:
        day = "Wednesday"
        break   
    case 4:
        day = "Thursday"
        break   
    case 5:
        day = "Friday"
        break
    case 6:
        day = "Saturday"
        break   
}
document.getElementById("switchControl").innerHTML=
"<p> Today is " + day + "</p>"

/* The default Keyword
    - The default keyword specifies a block of code to run if there is no case match.
    - The default keyword is optional.
    - The default can act as a fallback: */

switch (date){
    case 0:
        day = "Sunday"
    default:
        day = "another day."
}
document.getElementById("defaultSw").innerHTML=
"<p> Today is " + day + "</p>"
//-------------------------------------------------------------------//

/* The Boolean Data Type

In JavaScript, a Boolean is a primitive data type that can only have one of two values:

true or false

The Boolean value of an expression is the basis for all JavaScript comparisons and conditions. */

// The Boolean() Function
// You can use the Boolean() function to find out if an expression (or a variable) is true:
let x = 8
let y = 9

let z = Boolean(x > y) // This is 'true'
document.getElementById("booleanSw").innerHTML=
"<p> If x = " + x + " and y = " + y + ", then the expression is " + "<strong>" + z + "</strong></p>"

//-------------------------------------------------------------------//
                
/*  */
                