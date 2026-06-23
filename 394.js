/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function(s) {
    const numStack = [];
    const strStack = [];
    let curStr = '';
    let curNum = 0;

    for (const c of s) {
        if (!isNaN(Number(c))) {
            // 拼接多位数系数
            curNum = curNum * 10 + Number(c);
        } else if (c === '[') {
            // 数字、当前字符串入栈，重置
            numStack.push(curNum);
            strStack.push(curStr);
            curNum = 0;
            curStr = '';
        } else if (c === ']') {
            // 取出倍数和前缀，拼接重复字符串
            const k = numStack.pop();
            const preStr = strStack.pop();
            curStr = preStr + curStr.repeat(k);
        } else {
            // 普通字符直接拼接
            curStr += c;
        }
    }
    return curStr;
};