/**
 * @param {string} s
 * @param {string[]} words
 * @return {number[]}
 */
var findSubstring = function(s, words) {
    const res = [];
    if (!s.length || !words.length) return res;

    const wLen = words[0].length;
    const wCnt = words.length;
    const totalLen = wLen * wCnt;
    const sLen = s.length;
    if (totalLen > sLen) return res;

    // 基准单词频次表
    const wordMap = new Map();
    for (const word of words) {
        wordMap.set(word, (wordMap.get(word) || 0) + 1);
    }

    // 枚举 0 ~ wLen-1 所有起始偏移
    for (let offset = 0; offset < wLen; offset++) {
        let left = 0;
        const windowMap = new Map();
        for (let right = 0; offset + (right + 1) * wLen <= sLen; right++) {
            // 截取当前单词
            const curWord = s.slice(offset + right * wLen, offset + (right + 1) * wLen);
            // 不在目标单词中，清空窗口，左指针跳到下一位
            if (!wordMap.has(curWord)) {
                windowMap.clear();
                left = right + 1;
                continue;
            }
            // 当前单词入窗口
            windowMap.set(curWord, (windowMap.get(curWord) || 0) + 1);
            // 当前单词数量超过基准，收缩左边界
            while (windowMap.get(curWord) > wordMap.get(curWord)) {
                const leftWord = s.slice(offset + left * wLen, offset + (left + 1) * wLen);
                windowMap.set(leftWord, windowMap.get(leftWord) - 1);
                left++;
            }
            // 窗口单词总数等于总数量，匹配成功
            if (right - left + 1 === wCnt) {
                const startIdx = offset + left * wLen;
                res.push(startIdx);
            }
        }
    }
    return res;
};