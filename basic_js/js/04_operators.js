    /* Basic operators */
    
    let unitPrice, amount, total; // variables
    unitPrice = 15;
    amount = 7;
    total = unitPrice * amount;
    let first_Operate = document.getElementById("firstOperate")
    first_Operate.innerHTML=
    "<p> Price of unit: " + unitPrice + "</p>" +
    "<p> Amount: " + amount +
    "<p> The total purchase price is: " + "$" + total + "</p>"

    /* The "+" symbol can also be used for concatenation, for both text and numbers.*/
    /* Basic operators work the same way in JS as they do in other programming languages.
         Operators: + - * 
         Operators are for Mathematical and Logical Computations
        - The Assignment Operator = assigns values
        - The Addition Operator + adds values
        - The Multiplication Operator * multiplies values
        - The Comparison Operator > compares values
        -------------------------------------------------- 
            Operator  |	Description
        --------------|-----------------------------------    
                +	  |   Addition
                -	  |  Subtraction
                *	  |  Multiplication
                **	  |  Exponentiation
                /	  |   Division
                %	  |  Modulus (Division Remainder)
                ++	  |   Increment
                --	  |   Decrement
        -------------------------------------------------- */     
    /* Source: https://www.w3schools.com/js/js_operators.asp */