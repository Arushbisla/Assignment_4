let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));
let current = N;

for (var i = 0; i < 3; i++) {
    if (current % 2 === 0) {
        current = (current / 2) + seed;
    } else {
        current = (current * 3) + seed;
    }
}

let midDigit = Math.floor((current / 10) % 10);

if (current >= 100 && current <= 999 && midDigit === seed) {
    alert("YES, " + current);
} else {
    alert("NO, " + current);
}