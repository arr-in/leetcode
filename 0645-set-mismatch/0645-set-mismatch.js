var findErrorNums = function(nums) {
    let seen = new Set();
    let duplicate = -1;
    let missing = -1;
    for (let num of nums) {
        if (seen.has(num)) {
            duplicate = num;
        }
        seen.add(num);
    }
    for (let i = 1; i <= nums.length; i++) {
        if (!seen.has(i)) {
            missing = i;
        }
    }
    return [duplicate, missing];
};