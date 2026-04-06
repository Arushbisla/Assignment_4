let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));
let resultX = -1;

for (var X = 0; X <= 10000; X++) {
    let num = N + X;
    if (num % K === 0) {
        let s = num.toString();
        let rev = s.split("").reverse().join("");
        if (s === rev) {
            resultX = X;
            break;
        }
    }
}
alert(resultX);