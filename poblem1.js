let L = parseInt(prompt("Enter L:"));
let R = parseInt(prompt("Enter R:"));
let K = parseInt(prompt("Enter K:"));
let count = 0;

for (var x = L; x < R; x++) {
    if (x % K === 0) {
        let temp = x;
        let sumOfDigits = 0;
        let hasZero = false;

        while (temp > 0) {
            let digit = temp % 10;
            if (digit === 0) {
                hasZero = true;
            }
            sumOfDigits = sumOfDigits + digit;
            temp = Math.floor(temp / 10);
        }

        if (hasZero === false && sumOfDigits > 1) {
            let isPrime = true;
            for (var i = 2; i <= Math.sqrt(sumOfDigits); i++) {
                if (sumOfDigits % i === 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime === true) {
                count++;
            }
        }
    }
}
alert(count);