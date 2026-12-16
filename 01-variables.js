"use strict"
console.log('wassup');

console.log(3**3);
const age=18;
let fullName="Piyush";
let a=42;
let avb=123;
a=12;
const ok = confirm(`allow cookies?`)
console.log(ok)        // true or false, depending on what you clicked

if (ok) {
  console.log("cookies allowed 😈")
} else {
  console.log("nice try 😈")
}

function add2(num){
   return num+2;
}
const value=add2(a);
console.log(value);
console.log( `ur total cost is $${age} `);

document.getElementById("p1").textContent = `Your name is ${fullName}`;

document.getElementById("submitBtn").onclick = function () {
  const name = document.getElementById("nameBox").value;
  document.getElementById("p1").textContent = `Hello ${name}`;
};


