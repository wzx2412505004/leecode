```javascript
/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function(edges) {
    const parent = [];
    const find = x => {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    }
    for(let i = 0; i < edges.length; i++) parent[i+1] = i+1;
    let ans = [];
    for(const [a,b] of edges){
        let ra = find(a), rb = find(b);
        if(ra === rb) ans = [a,b];
        else parent[rb] = ra;
    }
    return ans;
};
```