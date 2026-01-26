function checkProbabilityTheory(count){
    const numbers = [];
    let evenCount = 0;
    let oddCount = 0;

    for (let i = 0; i < count; i++) {
        const randomNumber = Math.floor (Math.random ()* (1000-100 +1) +100);
        numbers.push (randomNumber);

        if(randomNumber % 2 === 0){
            evenCount++;
            } else {
                oddCount++;
            }

    }
    const evenPercentage = (evenCount/count)*100;
    const oddPercentage = (oddCount/count)*100;

    return {
        numbers,
        evenCount,
        oddCount,
        evenPercentage,
        oddPercentage
    };
}

const result = checkProbabilityTheory (500);
console.log (result);
