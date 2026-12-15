"use strict";

const totalMarks = 500;

const m1 = 95;
const m2 = 92;
const m3 = 98;
const m4 = 90;
const m5 = 94;

if (
  m1 < 0 || m1 > 100 ||
  m2 < 0 || m2 > 100 ||
  m3 < 0 || m3 > 100 ||
  m4 < 0 || m4 > 100 ||
  m5 < 0 || m5 > 100
) {
  console.log("Invalid marks! Marks must be between 0 and 100.");
} else {
  const totalObtained = m1+m2+m3+m4+m5;
  const percentage = (totalObtained / totalMarks) * 100;
  const isPass = m1 >= 35 && m2 >= 35 && m3 >= 35 && m4 >= 35 && m5 >= 35 && percentage >= 40;

  let grade = "";

  if (!isPass) {
    grade = "F";
  } else if (percentage >= 90) {
    grade = "O";
  } else if (percentage >=80) {
    grade = "A+";
  } else if (percentage >= 70) {
    grade = "A";
  } else if (percentage >= 60) {
    grade = "B+";
  } else if (percentage >= 50) {
    grade = "B";
  } else if (percentage >= 40) {
    grade = "C";
  }

  console.log(`Subject 1: ${m1}`);
  console.log(`Subject 2: ${m2}`);
  console.log(`Subject 3: ${m3}`);
  console.log(`Subject 4: ${m4}`);
  console.log(`Subject 5: ${m5}`);
  console.log(`Total: ${totalObtained}/${totalMarks}`);
  console.log(`Percentage: ${percentage.toFixed(2)}%`);
  console.log(`Grade: ${grade}`);

  if (isPass) {
    console.log("Result: PASS");
  } else {
    console.log("Result: FAIL");
  }
}
