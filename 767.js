/**
 * @param {string} s
 * @return {string}
 */
var reorganizeString = function(s) {
    const cnt = new Array(26).fill(0);
    let maxCount = 0, maxCharIdx = 0;
    const n = s.length;
    // 统计每个字母出现次数，修正编码计算
    for (let c of s) {
        const idx = c.charCodeAt() - 97;
        cnt[idx]++;
        if (cnt[idx] > maxCount) {
            maxCount = cnt[idx];
            maxCharIdx = idx;
        }
    }
    // 最多字符超过阈值，无法重构
    if (maxCount > Math.floor((n + 1) / 2)) return "";

    const res = new Array(n);
    let pos = 0;
    // 高频字符填充偶数下标
    while (cnt[maxCharIdx]--) {
        res[pos] = String.fromCharCode(maxCharIdx + 97);
        pos += 2;
    }
    // 填充剩余字符
    for (let i = 0; i < 26; i++) {
        while (cnt[i]-- > 0) {
            if (pos >= n) pos = 1;
            res[pos] = String.fromCharCode(i + 97);
            pos += 2;
        }
    }
    return res.join("");
};