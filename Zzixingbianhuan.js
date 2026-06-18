/**
 * @param {string} s
 * @param {number} numRows
 * @return {string}
 */
var convert = function(s, numRows) {
    // 只有一行直接返回原串
    if (numRows === 1) return s;
    // 初始化每行存储容器
    const rows = new Array(numRows).fill('');
    let row = 0;
    let down = true; // 标记当前是否向下走
    
    for (const char of s) {
        rows[row] += char;
        // 切换方向
        if (down) {
            row++;
            // 走到最后一行，改为向上
            if (row === numRows - 1) down = false;
        } else {
            row--;
            // 走到第一行，改为向下
            if (row === 0) down = true;
        }
    }
    // 拼接所有行
    return rows.join('');
};