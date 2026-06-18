/**
 * @param {string[]} words
 * @param {number} maxWidth
 * @return {string[]}
 */
var fullJustify = function(words, maxWidth) {
    const res = [];
    let rowWords = []; // 当前行单词列表
    let rowLen = 0;    // 当前单词总长度（不含间隔空格）

    for (const word of words) {
        // 判断加入该单词后是否超出宽度：原有长度 + 至少1个分隔空格 + 新单词长度
        if (rowLen + rowWords.length + word.length > maxWidth) {
            // 处理当前已满的一行
            res.push(formatRow(rowWords, rowLen, maxWidth, false));
            // 重置当前行
            rowWords = [word];
            rowLen = word.length;
        } else {
            rowWords.push(word);
            rowLen += word.length;
        }
    }
    // 处理最后一行（左对齐）
    res.push(formatRow(rowWords, rowLen, maxWidth, true));
    return res;
};

/**
 * 格式化单行文本
 * @param {string[]} words 本行单词
 * @param {number} wordLenSum 单词总字符长度
 * @param {number} maxW 最大宽度
 * @param {boolean} isLast 是否最后一行
 * @returns {string}
 */
function formatRow(words, wordLenSum, maxW, isLast) {
    const wordCount = words.length;
    // 只有一个单词直接左对齐，末尾补空格
    if (wordCount === 1 || isLast) {
        let line = words.join(' ');
        return line + ' '.repeat(maxW - line.length);
    }
    // 总空格数
    const totalSpace = maxW - wordLenSum;
    // 间隔数量
    const gapCount = wordCount - 1;
    // 基础每个间隔空格数
    const baseSpace = Math.floor(totalSpace / gapCount);
    // 需要多分配1个空格的间隔数量（前extra个间隔多1格）
    const extra = totalSpace % gapCount;

    let line = '';
    for (let i = 0; i < wordCount; i++) {
        line += words[i];
        // 最后一个单词不加空格
        if (i === wordCount - 1) break;
        // 前extra个间隔多1个空格
        const spaceNum = baseSpace + (i < extra ? 1 : 0);
        line += ' '.repeat(spaceNum);
    }
    return line;
}