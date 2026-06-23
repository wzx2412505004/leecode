/**
 * @param {string} s
 * @return {number}
 */
var calculate = function(s) {
    const stack = [];
    let num = 0;
    let op = '+'; // 记录前一个运算符

    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (!isNaN(parseInt(c))) {
            num = num * 10 + Number(c);
        }
        // 遇到运算符 或 到末尾，处理前一段运算
        if ((['+', '-', '*', '/'].includes(c)) || i === s.length - 1) {
            switch(op) {
                case '+':
                    stack.push(num);
                    break;
                case '-':
                    stack.push(-num);
                    break;
                case '*':
                    stack.push(stack.pop() * num);
                    break;
                case '/':
                    // 整数除法向零取整
                    stack.push(Math.trunc(stack.pop() / num));
                    break;
            }
            op = c;
            num = 0;
        }
    }
    // 栈内全部相加
    return stack.reduce((a, b) => a + b, 0);
};
