/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function(s, t) {
    // 1. 统计t字符需求
    const need = new Map();
    for (const c of t) {
        need.set(c, (need.get(c) || 0) + 1);
    }
    let needCount = need.size; // 需要凑齐的字符种类
    const window = new Map(); // 当前窗口内字符计数

    let left = 0, valid = 0;
    // 记录最小窗口 [起始索引, 长度]
    let start = 0, minLen = Infinity;

    for (let right = 0; right < s.length; right++) {
        const c = s[right];
        if (need.has(c)) {
            window.set(c, (window.get(c) || 0) + 1);
            // 当前字符数量刚好满足需求，匹配种类+1
            if (window.get(c) === need.get(c)) {
                valid++;
            }
        }

        // 窗口已满足条件，收缩左边界
        while (valid === needCount) {
            const curLen = right - left + 1;
            // 更新最小窗口
            if (curLen < minLen) {
                minLen = curLen;
                start = left;
            }
            // 移除左指针字符
            const leftC = s[left];
            left++;
            if (need.has(leftC)) {
                if (window.get(leftC) === need.get(leftC)) {
                    valid--; // 失去一种匹配
                }
                window.set(leftC, window.get(leftC) - 1);
            }
        }
    }
    return minLen === Infinity ? "" : s.slice(start, start + minLen);
};