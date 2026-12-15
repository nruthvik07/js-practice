"use strict"

const totalPaise = 10002;
const people = 4;
const baseShare = Math.floor(totalPaise / people);
const leftover = totalPaise % people;
let count=0;

for (let i=1; i<= people; i++) {
  let share
  if (i <= leftover) {
    share=baseShare+1;
  } else {
    share=baseShare;
  }

  console.log(`Person ${i} pays ₹${(share / 100).toFixed(2)}`);
  count+=share;
}

const ok=count===totalPaise ? "✔" : "✘ mismatch";
console.log(`Total: ₹${(count / 100).toFixed(2)} (${count} paise) ${ok}`);
