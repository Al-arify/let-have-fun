function reverseInteger(number) {
    let isNegative = false;
    if (number < 0) {
        isNegative = true;
        number = -number;
    }
    let reversedNumber = 0;
    let currentNumber = number;
    while (currentNumber > 0) {
        let lastDigit = currentNumber % 10;
        reversedNumber = reversedNumber * 10 + lastDigit;
        currentNumber = Math.floor(currentNumber / 10);
    }
    if (isNegative) {
        return -reversedNumber;
    }
    return reversedNumber;
}
console.log(reverseInteger(-123));