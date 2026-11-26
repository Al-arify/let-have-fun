function checkPerfectNumber(number) {
    let divisorSum = 0;
    let divisor = 1;
    while (divisor < number) {
        if (number % divisor === 0) {
            divisorSum = divisorSum + divisor;
        }
        divisor++;
    }
    return divisorSum === number;
}
console.log(checkPerfectNumber(28));