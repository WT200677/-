/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var nextPermutation = function(nums) {
    const len = nums.length;
    let i = len - 2;
    // 步骤1：找左侧第一个下降点 i
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        i--;
    }
    if (i >= 0) {
        // 步骤2：找右侧第一个比 nums[i] 大的 j
        let j = len - 1;
        while (nums[j] <= nums[i]) {
            j--;
        }
        // 步骤3：交换 i、j
        [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    // 步骤4：反转 i 右侧区间
    let left = i + 1, right = len - 1;
    while (left < right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
        left++;
        right--;
    }
};