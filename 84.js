/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function(heights) {
    const stack = [];
    let maxArea = 0;
    // 末尾补0，强制弹出栈内所有元素
    heights.push(0);
    for(let i = 0; i < heights.length; i++){
        // 当前高度小于栈顶高度，计算栈顶柱子面积
        while(stack.length && heights[i] < heights[stack[stack.length - 1]]){
            const curIdx = stack.pop();
            const h = heights[curIdx];
            const w = stack.length ? i - stack[stack.length - 1] - 1 : i;
            maxArea = Math.max(maxArea, h * w);
        }
        stack.push(i);
    }
    return maxArea;
};