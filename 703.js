var KthLargest = function(k, nums) {
    this.k = k;
    this.minHeap = [];
    // 初始化堆
    for(let num of nums) {
        this.pushHeap(num);
    }
};

// 小顶堆上浮
KthLargest.prototype.upHeap = function(idx) {
    while(idx > 0) {
        const parent = (idx - 1) >> 1;
        if(this.minHeap[parent] <= this.minHeap[idx]) break;
        [this.minHeap[parent], this.minHeap[idx]] = [this.minHeap[idx], this.minHeap[parent]];
        idx = parent;
    }
};

// 小顶堆下沉
KthLargest.prototype.downHeap = function(idx) {
    const len = this.minHeap.length;
    while(true) {
        let left = idx * 2 + 1;
        let right = idx * 2 + 2;
        let minIdx = idx;
        if(left < len && this.minHeap[left] < this.minHeap[minIdx]) minIdx = left;
        if(right < len && this.minHeap[right] < this.minHeap[minIdx]) minIdx = right;
        if(minIdx === idx) break;
        [this.minHeap[idx], this.minHeap[minIdx]] = [this.minHeap[minIdx], this.minHeap[idx]];
        idx = minIdx;
    }
};

// 插入堆并维护长度不超过k
KthLargest.prototype.pushHeap = function(num) {
    this.minHeap.push(num);
    this.upHeap(this.minHeap.length - 1);
    if(this.minHeap.length > this.k) {
        this.minHeap[0] = this.minHeap.pop();
        this.downHeap(0);
    }
};

/** 
 * @param {number} val
 * @return {number}
 */
KthLargest.prototype.add = function(val) {
    this.pushHeap(val);
    return this.minHeap[0];
};

/** 
 * Your KthLargest object will be instantiated and called as such:
 * var obj = new KthLargest(k, nums)
 * var param_1 = obj.add(val)
 */