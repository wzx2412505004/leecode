/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) {
    const count = new Map();
    // 第一次遍历统计每个字符出现次数
    for (const c of s) {
        count.set(c, (count.get(c) || 0) + 1);
    }
    // 第二次遍历按顺序找第一个次数为1的字符
    for (let i = 0; i < s.length; i++) {
        if (count.get(s[i]) === 1) {
            return i;
        }
    }
    // 无唯一字符
    return -1;
};