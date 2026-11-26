function hammingWeight(number) {
    let countOnes = 0;
    let currentNumber = number;
    while (currentNumber > 0) {
        if (currentNumber % 2 === 1) {
            countOnes++;
        }
        currentNumber = Math.floor(currentNumber / 2);
    }
    return countOnes;
}
console.log(hammingWeight(11));
