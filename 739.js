/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) {
    const n = temperatures.length;
    const res = new Array(n).fill(0);
    const stack = []; // 单调递减栈，存下标

    for (let i = 0; i < n; i++) {
        // 当前温度 > 栈顶对应温度，找到下一个更高温
        while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
            const prevIdx = stack.pop();
            res[prevIdx] = i - prevIdx;
        }
        stack.push(i);
    }
    return res;
};