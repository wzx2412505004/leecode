```javascript
/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function(matrix, k) {
    const n = matrix.length;
    let left = matrix[0][0], right = matrix[n - 1][n - 1];

    const countLess = (mid) => {
        let cnt = 0;
        let i = n - 1, j = 0;
        while (i >= 0 && j < n) {
            if (matrix[i][j] <= mid) {
                cnt += i + 1;
                j++;
            } else {
                i--;
            }
        }
        return cnt;
    };

    while (left < right) {
        const mid = (left + right) >> 1;
        const cnt = countLess(mid);
        if (cnt < k) left = mid + 1;
        else right = mid;
    }
    return left;
};
```