/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    // 哈希表：记录每个字符最后一次出现的索引
    const map = new Map();
    // 滑动窗口左边界
    let left = 0;
    // 记录最长子串长度
    let maxLen = 0;

    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        // 如果当前字符已经在窗口内出现过，更新左边界到重复字符的下一个位置
        if (map.has(char) && map.get(char) >= left) {
            left = map.get(char) + 1;
        }
        // 更新当前字符的最新索引
        map.set(char, right);
        // 更新最长长度
        maxLen = Math.max(maxLen, right - left + 1);
    }

    return maxLen;
};