/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
var removeKdigits = function(num, k) {
    const stack = [];
    // 单调栈，移除逆序大数字
    for (let c of num) {
        while (k > 0 && stack.length && stack[stack.length - 1] > c) {
            stack.pop();
            k--;
        }
        stack.push(c);
    }
    // 还需删除，截去末尾k位
    while (k--) stack.pop();
    // 去除前导零
    let res = stack.join('').replace(/^0+/, '');
    return res === '' ? '0' : res;
};