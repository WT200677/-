/**
 * @param {number} m 行数
 * @param {number} n 列数
 * @return {number}
 */
var uniquePaths = function(m, n) {
    // 初始化第一行全1
    const dp = new Array(n).fill(1);
    // 从第二行开始遍历
    for(let i = 1; i < m; i++) {
        for(let j = 1; j < n; j++) {
            dp[j] = dp[j] + dp[j - 1];
        }
    }
    return dp[n - 1];
};