"use strict";

function marksReport(marks) {
    if (marks.length === 0) {
        return null;
    }

    let count = marks.length;
    let highest = marks[0];
    let pass = 0;
    let avg = 0;

    for (let i = 0; i < marks.length; i++) {
        avg += marks[i];
        if (marks[i] > highest) {
            highest = marks[i];
        }
        if (marks[i] >= 35) {
            pass++;
        }
    }

    avg = Number((avg / count).toFixed(2));

    return { count, avg, highest, pass };
}

// returning null for [] because marks[0] is undefined and 0 / 0 is NaN
let marks = [78, 45, 90, 33, 60];
console.log(marksReport(marks));
console.log(marksReport([]));
