console.log("start:", age);          // undefined → declaration hoisted, value not

age = 45;
console.log("after line 1:", age);   // 45 → normal assignment, in order

console.log("allowed?", isAllowedToVote(age));  

var age = 12;
console.log("end:", age);            // 12

var isAllowedToVote= function(age) {
    return age >= 18;
}