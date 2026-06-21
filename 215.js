```javascript
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findKthLargest = function(nums, k) {
    const targetIdx = nums.length - k;
    const quickSelect = (l, r) => {
        let pivot = nums[r];
        let i = l;
        for(let j = l; j < r; j++){
            if(nums[j] <= pivot){
                [nums[i], nums[j]] = [nums[j], nums[i]];
                i++;
            }
        }
        [nums[i], nums[r]] = [nums[r], nums[i]];
        if(i === targetIdx) return nums[i];
        return i < targetIdx ? quickSelect(i+1, r) : quickSelect(l, i-1);
    }
    return quickSelect(0, nums.length - 1);
};
```