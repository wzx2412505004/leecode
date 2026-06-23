/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var shortestSubarray = function(nums, k) {
    const n = nums.length;
    // 前缀和数组，prefix[0]=0, prefix[i]为前i项和
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    // 单调递增队列，存储前缀和下标
    const deque = [];
    let minLen = Infinity;

    for (let i = 0; i <= n; i++) {
        // 队首满足 prefix[i] - prefix[front] >= k，更新最短长度并弹出
        while (deque.length && prefix[i] - prefix[deque[0]] >= k) {
            minLen = Math.min(minLen, i - deque.shift());
        }
        // 维持队列单调递增：队尾大于等于当前前缀和则弹出
        while (deque.length && prefix[i] <= prefix[deque[deque.length - 1]]) {
            deque.pop();
        }
        deque.push(i);
    }
    return minLen === Infinity ? -1 : minLen;
};