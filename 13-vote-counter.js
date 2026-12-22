"use strict";

function countVotes(votes) {
    if (votes.length === 0) {
        return null;
    }

    const counts = {};
    let total = 0;

    for (let i = 0; i < votes.length; i++) {
        const vote = votes[i].trim().toLowerCase();

        if (counts[vote] === undefined) {
            counts[vote] = 1;
        } else {
            counts[vote]++;
        }
        total++;
    }

    return { counts, total };
}

// returning null for [] since there are no votes to count
console.log(countVotes(["tea", "coffee", "tea", "juice", "coffee", "tea"]));
console.log(countVotes(["Tea", " tea ", "COFFEE", "water"]));
console.log(countVotes([]));
