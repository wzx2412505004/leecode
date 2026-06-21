var MedianFinder = function() {
    this.maxHeap = []; // 存较小一半，大顶堆，堆顶是左半最大值
    this.minHeap = []; // 存较大一半，小顶堆，堆顶是右半最小值
};

// 大顶堆上浮
MedianFinder.prototype.upMax = function(i) {
    while(i > 0) {
        const p = (i - 1) >> 1;
        if(this.maxHeap[p] >= this.maxHeap[i]) break;
        [this.maxHeap[p], this.maxHeap[i]] = [this.maxHeap[i], this.maxHeap[p]];
        i = p;
    }
}
// 大顶堆下沉
MedianFinder.prototype.downMax = function(i) {
    const len = this.maxHeap.length;
    while(true) {
        let l = i*2+1, r = i*2+2, m = i;
        if(l < len && this.maxHeap[l] > this.maxHeap[m]) m = l;
        if(r < len && this.maxHeap[r] > this.maxHeap[m]) m = r;
        if(m === i) break;
        [this.maxHeap[i], this.maxHeap[m]] = [this.maxHeap[m], this.maxHeap[i]];
        i = m;
    }
}
// 小顶堆上浮
MedianFinder.prototype.upMin = function(i) {
    while(i > 0) {
        const p = (i - 1) >> 1;
        if(this.minHeap[p] <= this.minHeap[i]) break;
        [this.minHeap[p], this.minHeap[i]] = [this.minHeap[i], this.minHeap[p]];
        i = p;
    }
}
// 小顶堆下沉
MedianFinder.prototype.downMin = function(i) {
    const len = this.minHeap.length;
    while(true) {
        let l = i*2+1, r = i*2+2, m = i;
        if(l < len && this.minHeap[l] < this.minHeap[m]) m = l;
        if(r < len && this.minHeap[r] < this.minHeap[m]) m = r;
        if(m === i) break;
        [this.minHeap[i], this.minHeap[m]] = [this.minHeap[m], this.minHeap[i]];
        i = m;
    }
}

/** 
 * @param {number} num
 * @return {void}
 */
MedianFinder.prototype.addNum = function(num) {
    // 数值小/等于左半最大值，放入大顶堆；空也先进大顶堆
    if(!this.maxHeap.length || num <= this.maxHeap[0]) {
        this.maxHeap.push(num);
        this.upMax(this.maxHeap.length - 1);
    } else {
        this.minHeap.push(num);
        this.upMin(this.minHeap.length - 1);
    }

    // 平衡规则：大顶堆最多比小顶堆多1个；小顶堆不能更长
    // 左堆过长
    if(this.maxHeap.length > this.minHeap.length + 1) {
        const val = this.maxHeap[0];
        this.maxHeap[0] = this.maxHeap.pop();
        this.downMax(0);
        this.minHeap.push(val);
        this.upMin(this.minHeap.length - 1);
    }
    // 右堆过长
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
    // 总数奇数，左堆多一个，取左堆顶
    if(this.maxHeap.length > this.minHeap.length) {
        return this.maxHeap[0];
    }
    // 偶数取两堆平均值
    return (this.maxHeap[0] + this.minHeap[0]) / 2;
};

/** 
 * Your MedianFinder object will be instantiated and called as such:
 * var obj = new MedianFinder()
 * obj.addNum(num)
 * var param_2 = obj.findMedian()
 */