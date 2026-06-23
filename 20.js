/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    const map = { ')':'(', ']':'[', '}':'{' };
    const stack = [];
    for(let c of s) {
        if(map[c]) {
            // 右括号，栈顶不匹配或栈空直接false
            if(stack.pop() !== map[c]) return false;
        } else {
            // 左括号入栈
            stack.push(c);
        }
    }
    // 栈空才全部匹配
    return stack.length === 0;
};