var MedianFinder = function() {
    // 大顶堆：存较小一半，堆顶是左半最大值
    this.maxHeap = [];
    // 小顶堆：存较大一半，堆顶是右半最小值
    this.minHeap = [];
};

// 大顶堆上浮
MedianFinder.prototype.upMax = function(idx) {
    while(idx > 0) {
        const p = (idx - 1) >> 1;
        if(this.maxHeap[p] >= this.maxHeap[idx]) break;
        [this.maxHeap[p], this.maxHeap[idx]] = [this.maxHeap[idx], this.maxHeap[p]];
        idx = p;
    }
};
// 大顶堆下沉
MedianFinder.prototype.downMax = function(idx) {
    const len = this.maxHeap.length;
    while(true) {
        let l = idx * 2 + 1, r = idx * 2 + 2, maxIdx = idx;
        if(l < len && this.maxHeap[l] > this.maxHeap[maxIdx]) maxIdx = l;
        if(r < len && this.maxHeap[r] > this.maxHeap[maxIdx]) maxIdx = r;
        if(maxIdx === idx) break;
        [this.maxHeap[idx], this.maxHeap[maxIdx]] = [this.maxHeap[maxIdx], this.maxHeap[idx]];
        idx = maxIdx;
    }
};
// 小顶堆上浮
MedianFinder.prototype.upMin = function(idx) {
    while(idx > 0) {
        const p = (idx - 1) >> 1;
        if(this.minHeap[p] <= this.minHeap[idx]) break;
        [this.minHeap[p], this.minHeap[idx]] = [this.minHeap[idx], this.minHeap[p]];
        idx = p;
    }
};
// 小顶堆下沉
MedianFinder.prototype.downMin = function(idx) {
    const len = this.minHeap.length;
    while(true) {
        let l = idx * 2 + 1, r = idx * 2 + 2, minIdx = idx;
        if(l < len && this.minHeap[l] < this.minHeap[minIdx]) minIdx = l;
        if(r < len && this.minHeap[r] < this.minHeap[minIdx]) minIdx = r;
        if(minIdx === idx) break;
        [this.minHeap[idx], this.minHeap[minIdx]] = [this.minHeap[minIdx], this.minHeap[idx]];
        idx = minIdx;
    }
};

/** 
 * @param {number} num
 * @return {void}
 */
MedianFinder.prototype.addNum = function(num) {
    // 规则：num小于等于左堆最大值进大顶堆，否则进小顶堆；空则默认进大顶堆
    if(this.maxHeap.length === 0 || num <= this.maxHeap[0]) {
        this.maxHeap.push(num);
        this.upMax(this.maxHeap.length - 1);
    } else {
        this.minHeap.push(num);
        this.upMin(this.minHeap.length - 1);
    }

    // 平衡1：大顶堆长度超过小顶堆2个，移动堆顶到小顶堆
    if(this.maxHeap.length > this.minHeap.length + 1) {
        const val = this.maxHeap[0];
        this.maxHeap[0] = this.maxHeap.pop();
        this.downMax(0);
        this.minHeap.push(val);
        this.upMin(this.minHeap.length - 1);
    }
    // 平衡2：小顶堆长度超过大顶堆，移动堆顶到大顶堆
    if(this.minHeap.length > this.maxHeap.length) {
        const val = this.minHeap[0];
        this.minHeap[0] = this.minHeap.pop();
        this.downMin(0);
        this.maxHeap.push(val);
        this.upMax(this.maxHeap.length - 1);
    }
};

/**
 * @return {number}
 */
MedianFinder.prototype.findMedian = function() {
    // 总数奇数，大顶堆多一个，取大顶堆顶
    if(this.maxHeap.length > this.minHeap.length) {
        return this.maxHeap[0];
    }
    // 偶数取两堆顶平均值
    return (this.maxHeap[0] + this.minHeap[0]) / 2;
};

/** 
 * Your MedianFinder object will be instantiated and called as such:
 * var obj = new MedianFinder()
 * obj.addNum(num)
 * var param_2 = obj.findMedian()
 */