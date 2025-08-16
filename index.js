function totalFine(fare) {

if (typeof fare != "number" || fare < 1) {

return "Invalid";

}

var fine = fare + fare * 0.2 + 30;

return fine;

}

function onlyCharacter(str) {

if (typeof str != "string") {

return "Invalid";

}

var fixedStr = str.split(" ").join("").toUpperCase();

return fixedStr;

}

function bestTeam(player1, player2) {

if (typeof player1 != "object" || typeof player2 != "object") {

return "Invalid";

}

var score1 = player1.foul + player1.cardY + player1.cardR;

var score2 = player2.foul + player2.cardY + player2.cardR;

if (score1 > score2) {

return player2.name;

} else if (score2 > score1) {

return player1.name;

} else {

return "Tie";

}

}

function isSame(arr1, arr2) {

if (Array.isArray(arr1) == false || Array.isArray(arr2) == false) {

return "Invalid";

}

if (arr1.length != arr2.length) {

return false;

}

for (var i = 0; i <= arr1.length - 1; i++) {

if (arr1[i] !== arr2[i]) {

return false;

} else {

continue;

}

}

return true;

}

function resultReport(marks) {

if (!Array.isArray(marks)) {

return "Invalid";

}

var finalScore = 0;

var passScore = 0;

var failScore = 0;

for (var i = 0; i < marks.length; i++) {

finalScore += marks[i];

if (marks[i] >= 40) {

passScore = passScore + 1;

} else {

failScore = failScore + 1;

}

}

if (isNaN(finalScore / marks.length)) {

return { finalScore: 0, pass: passScore, fail: failScore };

}

return {

finalScore: Math.round(finalScore / marks.length),

pass: passScore,

fail: failScore,

};

}