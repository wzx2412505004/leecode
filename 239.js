/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function(nums, k) {
    const deque = []; // 单调递减队列，存下标，队首是窗口最大值下标
    const res = [];
    for (let i = 0; i < nums.length; i++) {
        // 1. 移除队列尾部所有小于当前值的元素，维持递减
        while (deque.length && nums[i] >= nums[deque[deque.length - 1]]) {
            deque.pop();
        }
        deque.push(i);
        // 2. 队首下标超出窗口左边界，移除过期最大值
        while (deque[0] <= i - k) {
            deque.shift();
        }
        // 3. 窗口形成（i >= k - 1）时记录最大值
        if (i >= k - 1) {
            res.push(nums[deque[0]]);
        }
    }
    return res;
};