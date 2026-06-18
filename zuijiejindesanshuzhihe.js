/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var threeSumClosest = function(nums, target) {
    nums.sort((a, b) => a - b); // 升序排序
    let closestSum = nums[0] + nums[1] + nums[2]; // 初始化最接近的和
    
    for (let i = 0; i < nums.length - 2; i++) {
        let left = i + 1;
        let right = nums.length - 1;
        while (left < right) {
            const currentSum = nums[i] + nums[left] + nums[right];
            // 如果当前差值更小，更新答案
            if (Math.abs(currentSum - target) < Math.abs(closestSum - target)) {
                closestSum = currentSum;
            }
            // 完全匹配直接返回
            if (currentSum === target) return target;
            // 移动指针
            if (currentSum < target) {
                left++;
            } else {
                right--;
            }
        }
    }
    return closestSum;
};