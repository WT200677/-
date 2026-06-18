/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let end = s.length - 1;
    // 跳过末尾空格
    while (end >= 0 && s[end] === ' ') end--;
    let start = end;
    // 走到单词开头或字符串起点
    while (start >= 0 && s[start] !== ' ') start--;
    return end - start;
};