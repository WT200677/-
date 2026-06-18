/**
 * @param {number} n
 * @return {string}
 */
var countAndSay = function(n) {
    let prev = "1";
    // 从2迭代到n
    for(let i = 2; i <= n; i++) {
        let cur = "";
        let j = 0;
        const len = prev.length;
        while(j < len) {
            let cnt = 1;
            // 统计连续相同数字
            while(j + 1 < len && prev[j] === prev[j + 1]) {
                cnt++;
                j++;
            }
            cur += cnt + prev[j];
            j++;
        }
        prev = cur;
    }
    return prev;
};