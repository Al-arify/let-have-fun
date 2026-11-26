function mySqrt(number) {
    let count = 0;
    while ((count + 1) * (count + 1) <= number) {
        count++;
    }
    return count;
}
console.log(mySqrt(8));
