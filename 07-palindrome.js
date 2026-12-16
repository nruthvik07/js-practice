"use strict";

const word = "racecar";
const n = word.length;

if (n === 0) {
  console.log("Empty input");
} else {
  const newWord = word.toLowerCase();
  let left = 0;
  let right = n - 1;
  let isPalindrome = true;

  while (left < right) {
    if (newWord[left] !== newWord[right]) {
      isPalindrome = false;
      break;
    }
    left++;
    right--;
  }

  if (isPalindrome) {
    console.log(`"${word}" is a palindrome`);
  } else {
    console.log(`"${word}" is not a palindrome`);
  }
}
