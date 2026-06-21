```javascript
/**
 * @param {number[][]} graph
 * @return {boolean}
 */
var isBipartite = function(graph) {
    const n = graph.length;
    const color = new Array(n).fill(-1);
    for (let i = 0; i < n; i++) {
        if (color[i] === -1) {
            const queue = [i];
            color[i] = 0;
            while (queue.length) {
                const cur = queue.shift();
                for (const neighbor of graph[cur]) {
                    if (color[neighbor] === -1) {
                        color[neighbor] = color[cur] ^ 1;
                        queue.push(neighbor);
                    } else if (color[neighbor] === color[cur]) {
                        return false;
                    }
                }
            }
        }
    }
    return true;
};
```