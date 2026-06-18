/**
 * @param {number[][]} grid
 * @return {number}
 */
var minPathSum = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dp = new Array(n).fill(0);

    // 初始化第一行
    dp[0] = grid[0][0];
    for(let j = 1; j < n; j++) {
        dp[j] = dp[j - 1] + grid[0][j];
    }

    // 遍历剩余每一行
    for(let i = 1; i < m; i++) {
        // 每行第一个只能从上边来
        dp[0] = dp[0] + grid[i][0];
        for(let j = 1; j < n; j++) {
            // dp[j] = 上方值；dp[j-1] = 左侧值
            dp[j] = Math.min(dp[j], dp[j - 1]) + grid[i][j];
        }
    }
    return dp[n - 1];
};