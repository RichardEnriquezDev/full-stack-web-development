let output = document.getElementById("result")

output.innerHTML=
    "<p>First article: <strong>" + articles[0] + "</strong></p>" + "<p>There are <strong>" + articles.length + "</strong> items. </p>"

/*#######################################################################*/

    /* JavaScript Array length */
let length_Array = document.getElementById("lengthArray")

length_Array.innerHTML=
    "<p> The length of the array is: <strong>" + articles.length + "</strong> </p>";
/* The length property returns the length (size) of an array.
   The length property can also be used to set the length of an array. */
   /* A common use case is accessing the las element of an array: */
length_Array.innerHTML=
    "<p> The last element of the array is: <strong>" + articles[articles.length-1] + "</strong> </p>"

/*########################################################################*/

    /* JavaScript Array unshift() */
/* The unshift() method adds a new element to an array (at the beginning), and "unshift's" older elements */
articles.unshift("pants")
let unshift_array = document.getElementById("unshiftArray")
unshift_array.innerHTML=
"<p> The new item of the array and the first one in the list is: <strong> " + articles[0] + " </strong></p>"

/*########################################################################*/

    /* JavaScript Array push() */
/* The push() method adds a new element to an array (at the end) */
articles.push("blockheads")
let push_array = document.getElementById("pushArray")
push_array.innerHTML=
"<p> Other item added: <strong> " + articles[articles.length-1] + " </strong></p>"

/*########################################################################*/

    /* JavaScript Array shift() */
/* The shift() method removes the first array element and "shifts" all other elements to a lower index. */
articles.shift()
let shift_array = document.getElementById("shiftArray")
shift_array.innerHTML=
"<p> The first element of the array is removed. Now the first element is: <strong>" + articles[0] + "</strong></p>"

/*########################################################################*/

    /* JavaScript Array pop() */
/* The pop() method removes the last element from an array */
articles.pop()
let pop_array = document.getElementById("popArray")
pop_array.innerHTML=
"<p> The last item in the list has been removed; it is now: <strong>" + articles[articles.length - 1] + "</strong></p>"