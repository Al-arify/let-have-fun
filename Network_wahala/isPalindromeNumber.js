function isPalindromeNumber(number) {
    if (number < 0) {
        return false;
    }
    let originalNumber = number;
    let reversedNumber = 0;
    let currentNumber = number;
    while (currentNumber > 0) {
        let lastDigit = currentNumber % 10;
        reversedNumber = reversedNumber * 10 + lastDigit;
        currentNumber = Math.floor(currentNumber / 10);
    }
    return originalNumber === reversedNumber;
}
console.log(isPalindromeNumber(121));