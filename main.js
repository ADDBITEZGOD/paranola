function Palindrome(myString){
    var input = myString.replace(/["^A-Z0-9"]/ig, "").toLowerCase();
    var reversedInput = input.split('').reverse().join('');
    if (input === reversedInput){
        document.getElementById("p1").innerHTML="<div>" + myString + " is a palindrome </div>";
    }
    else{
        document.getElementById("p1").innerHTML="<div>" + myString + " is not a palindrome </div>";
    }
}

Palindrome("madam")
