/**
 * @param {number[]} nums
 * @return {number}
 */
var jump = function(nums) {
    const n = nums.length;
    if (n === 1) return 0; // 只有一个元素，不用跳
    let step = 0;
    let curMax = 0;
    let nextMax = 0;
    for (let i = 0; i < n - 1; i++) {
        nextMax = Math.max(nextMax, i + nums[i]);
        // 走到当前区间最远点，必须跳一次
        if (i === curMax) {
            curMax = nextMax;
            step++;
        }
    }
    return step;
};