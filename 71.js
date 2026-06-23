/**
 * @param {string} path
 * @return {string}
 */
var simplifyPath = function(path) {
    const stack = [];
    const parts = path.split('/');
    for(const p of parts) {
        if(p === '' || p === '.') continue;
        if(p === '..') {
            if(stack.length) stack.pop();
        } else {
            stack.push(p);
        }
    }
    return '/' + stack.join('/');
};