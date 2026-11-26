function isPowerOfTwo(number) {
    if (number < 1) {
        return false;
    }
    let currentValue = number;
    while (currentValue > 1) {
        if (currentValue % 2 !== 0) {
            return false;
        }
        currentValue = currentValue / 2;
    }
    return true;
}
console.log(isPowerOfTwo(16));

