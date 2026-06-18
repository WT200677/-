/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var isMatch = function(s, p) {
    const m = s.length;
    const n = p.length;
    // dp[i][j] s前i个，p前j个是否匹配
    const dp = Array.from({length: m + 1}, () => Array(n + 1).fill(false));
    dp[0][0] = true;

    // 初始化s为空，p以*开头
    for(let j = 1; j <= n; j++) {
        if(p[j - 1] === '*') {
            dp[0][j] = dp[0][j - 1];
        }
    }

    for(let i = 1; i <= m; i++) {
        for(let j = 1; j <= n; j++) {
            const sc = s[i - 1];
            const pc = p[j - 1];
            if(sc === pc || pc === '?') {
                dp[i][j] = dp[i - 1][j - 1];
            } else if(pc === '*') {
                // *匹配空 || *匹配当前字符
                dp[i][j] = dp[i][j - 1] || dp[i - 1][j];
            }
        }
    }
    return dp[m][n];
};