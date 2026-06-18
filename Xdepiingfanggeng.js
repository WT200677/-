/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function(x) {
    let left = 0, right = x;
    while(left <= right) {
        const mid = Math.floor((left + right) / 2);
        if(mid <= x / mid) {
            // mid 符合条件，尝试找更大的值
            left = mid + 1;
        } else {
            // mid 平方超过x，缩小右边界
            right = mid - 1;
        }
    }
    return right;
};