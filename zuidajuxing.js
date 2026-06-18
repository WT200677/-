/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function(matrix) {
    if(!matrix.length || !matrix[0].length) return 0;
    const m = matrix.length;
    const n = matrix[0].length;
    const heights = new Array(n).fill(0);
    let maxArea = 0;

    // 复用84题单调栈求柱状图最大面积
    const largestRect = (h) => {
        const arr = [...h, 0];
        const stack = [];
        let res = 0;
        for(let i = 0; i < arr.length; i++) {
            while(stack.length && arr[i] < arr[stack.at(-1)]) {
                const idx = stack.pop();
                const height = arr[idx];
                const left = stack.length ? stack.at(-1) : -1;
                const width = i - left - 1;
                res = Math.max(res, height * width);
            }
            stack.push(i);
        }
        return res;
    };

    // 逐行构建柱状图
    for(let i = 0; i < m; i++) {
        for(let j = 0; j < n; j++) {
            heights[j] = matrix[i][j] === "1" ? heights[j] + 1 : 0;
        }
        maxArea = Math.max(maxArea, largestRect(heights));
    }
    return maxArea;
};