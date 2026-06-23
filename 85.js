/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function(matrix) {
    if (!matrix.length || !matrix[0].length) return 0;
    const cols = matrix[0].length;
    const heights = new Array(cols).fill(0);
    let max = 0;

    // 复用84题柱状图最大矩形函数
    const largestRect = arr => {
        const stack = [];
        let res = 0;
        const temp = [...arr, 0];
        for (let i = 0; i < temp.length; i++) {
            while (stack.length && temp[i] < temp[stack.at(-1)]) {
                const h = temp[stack.pop()];
                const w = stack.length ? i - stack.at(-1) - 1 : i;
                res = Math.max(res, h * w);
            }
            stack.push(i);
        }
        return res;
    };

    for (const row of matrix) {
        // 更新每一列高度
        for (let j = 0; j < cols; j++) {
            heights[j] = row[j] === "1" ? heights[j] + 1 : 0;
        }
        max = Math.max(max, largestRect(heights));
    }
    return max;
};