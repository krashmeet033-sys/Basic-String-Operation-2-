// ===============================
// BASIC STRING OPERATIONS - LEVEL 1
// ===============================

// 1. Create a string variable
let challenge = "50 Days Of JavaScript";


// 2. Print the original string
console.log("1. Original String:", challenge);


// 3. Print the length of the string
console.log("2. Length of the string:", challenge.length);


// 4. Convert all letters to uppercase
console.log("3. Uppercase:", challenge.toUpperCase());


// 5. Convert all letters to lowercase
console.log("4. Lowercase:", challenge.toLowerCase());


// 6. Remove the first word using substring
console.log("5. Remove first word:", challenge.substring(3, challenge.length))



// 7. Slice 'Days Of JavaScript'
console.log("6. Slice Days Of JavaScript:", challenge.substring(3, challenge.length));


// 8. Check if the string contains 'Script'
console.log("7. Contains 'Script'?", challenge.includes("Script"));


// 9. Split the string into individual letters
console.log("8. Split into letters:", challenge.split(""));


// 10. Split the string into words
console.log("9. Split into words:", challenge.split(" "));


// 11. Convert company names into an array
let companies = "Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon";
console.log("10. Companies array:", companies.split(","));


// 12. Replace JavaScript with Python
console.log("11. Replace JavaScript with Python:", challenge.replace("JavaScript", "Python"));


// 13. Find character at index 15
console.log("12. Character at index 15:", challenge.charAt(15));


// 14. Find ASCII code of first letter 'J'
console.log("13. ASCII code of J:", challenge.charCodeAt(0));


// 15. Last occurrence of 'a'
console.log("14. Last index of 'a':", challenge.lastIndexOf("a"));


// 16. First occurrence of 'because'
let sentence = "You cannot end a sentence with because because because is a conjunction";
console.log("15. First 'because':", sentence.indexOf("because"));


// 17. Last occurrence of 'because'
console.log("16. Last 'because':", sentence.lastIndexOf("because"));


// 18. Search position of 'because'
console.log("17. Search 'because':", sentence.search("because"));


// Extra: first occurrence of 'a'
console.log("18. First index of 'a':", challenge.indexOf("a"));


// 19. Remove spaces from beginning and end
let spacedString = " 50 Days Of JavaScript ";
console.log("19. Trim spaces:", spacedString.trim());


// 20. Check if string starts with '50'
console.log("20. Starts with 50?", challenge.startsWith("50"));


// 21. Check if string ends with 'JavaScript'
console.log("21. Ends with JavaScript?", challenge.endsWith("JavaScript"));


// 22. Find all 'a' characters
console.log("22. Match all 'a':", challenge.match(/a/g));


// 23. Merge two strings
let part1 = "50 Days Of ";
let part2 = "JavaScript";
console.log("23. Concat result:", part1.concat(part2));

// 24. Repeat the string twice
console.log(`24. Repeat string: ${challenge} ${challenge}`);
