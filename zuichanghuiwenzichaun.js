/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    if (s.length < 2) return s; // 空串或单字符直接返回
    let start = 0, maxLen = 1;

    // 以 l 和 r 为中心向两边扩展
    const expand = (l, r) => {
        while (l >= 0 && r < s.length && s[l] === s[r]) {
            l--;
            r++;
        }
        // 返回回文子串的长度
        return r - l - 1;
    };

    for (let i = 0; i < s.length; i++) {
        // 奇数长度回文（中心是一个字符）
        const len1 = expand(i, i);
        // 偶数长度回文（中心是两个字符）
        const len2 = expand(i, i + 1);
        const len = Math.max(len1, len2);

        // 更新最长回文的起始位置和长度
        if (len > maxLen) {
            maxLen = len;
            start = i - Math.floor((len - 1) / 2);
        }
    }

    return s.substring(start, start + maxLen);
};