function climbStairs(totalSteps) {
    if (totalSteps <= 2) {
        return totalSteps;
    }
    let firstWay = 1;
    let secondWay = 2;
    let totalWays = 0;
    let stepCount = 3;
    while (stepCount <= totalSteps) {
        totalWays = firstWay + secondWay;
        firstWay = secondWay;
        secondWay = totalWays;
        stepCount++;
    }
    return secondWay;
}