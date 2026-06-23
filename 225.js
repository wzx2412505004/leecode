var MyStack = function() {
    this.queue = [];
};

MyStack.prototype.push = function(x) {
    const size = this.queue.length;
    this.queue.push(x);
    // 前面所有元素移到末尾
    for(let i = 0; i < size; i++){
        this.queue.push(this.queue.shift());
    }
};

MyStack.prototype.pop = function() {
    return this.queue.shift();
};

MyStack.prototype.top = function() {
    return this.queue[0];
};

MyStack.prototype.empty = function() {
    return this.queue.length === 0;
};