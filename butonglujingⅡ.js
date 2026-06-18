/**
 * @param {number[][]} obstacleGrid
 * @return {number}
 */
var uniquePathsWithObstacles = function(obstacleGrid) {
    const m = obstacleGrid.length;
    const n = obstacleGrid[0].length;
    // 起点有障碍物，直接无路径
    if (obstacleGrid[0][0] === 1) return 0;
    
    const dp = new Array(n).fill(0);
    dp[0] = 1; // 起点路径数初始为1

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            // 当前格子是障碍物，路径清零
            if (obstacleGrid[i][j] === 1) {
                dp[j] = 0;
            } else if (j > 0) {
                // 非第一列：上方dp[j] + 左侧dp[j-1]
                dp[j] = dp[j] + dp[j - 1];
            }
        }
    }
    return dp[n - 1];
};