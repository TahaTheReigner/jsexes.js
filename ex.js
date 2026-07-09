"use strict";


function palindrome(str) {
    if (str === str.split("").reverse().join("")) {
        console.log("C'est un palindrome");
    } else {
        console.log("Ce n'est pas un palindrome");
    }
}

palindrome("salut");
