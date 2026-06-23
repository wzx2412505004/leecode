/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function(nums) {
    const n = nums.length;
    const res = new Array(n).fill(-1);
    const stack = [];
    // 遍历两倍长度模拟循环数组
    for (let i = 0; i < 2 * n; i++) {
        const idx = i % n;
        while (stack.length && nums[idx] > nums[stack[stack.length - 1]]) {
            const top = stack.pop();
            res[top] = nums[idx];
        }
        // 只存入第一轮下标，避免重复处理
        if (i < n) stack.push(idx);
    }
    return res;
};