/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    if (strs.length === 0) return "";
    const first = strs[0];
    // 遍历第一个字符串的每一列字符
    for (let i = 0; i < first.length; i++) {
        const c = first[i];
        // 对比其余所有字符串第i位
        for (let j = 1; j < strs.length; j++) {
            const curStr = strs[j];
            // 当前字符串长度不足i 或 字符不相等，直接截取返回
            if (i >= curStr.length || curStr[i] !== c) {
                return first.slice(0, i);
            }
        }
    }
    // 第一个字符串全部匹配成功
    return first;
};