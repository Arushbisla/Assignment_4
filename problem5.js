let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));
let sum = 0;
let m = 0;
let checkValue = seed + 2;

while (sum < N) {
    m++;
    if (m % checkValue !== 0) {
        sum = sum + m;
    }
}

alert("m: " + m + ", sum: " + sum);