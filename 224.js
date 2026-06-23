/**
 * @param {string} s
 * @return {number}
 */
var calculate = function(s) {
    const stack = [];
    let num = 0;
    let sign = 1; // 当前数字符号，1正 -1负
    let res = 0;

    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (!isNaN(parseInt(c))) {
            // 拼接多位数
            num = num * 10 + parseInt(c);
        } else if (c === '+') {
            res += sign * num;
            num = 0;
            sign = 1;
        } else if (c === '-') {
            res += sign * num;
            num = 0;
            sign = -1;
        } else if (c === '(') {
            // 把当前结果和符号入栈，重置计算
            stack.push(res);
            stack.push(sign);
            res = 0;
            sign = 1;
        } else if (c === ')') {
            // 括号内结算
            res += sign * num;
            num = 0;
            // 取出括号前符号
            const preSign = stack.pop();
            const preRes = stack.pop();
            res = preRes + preSign * res;
        }
        // 空格直接跳过
    }
    // 加上最后一个数字
    res += sign * num;
    return res;
};