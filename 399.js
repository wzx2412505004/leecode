/**
 * @param {string[][]} equations
 * @param {number[]} values
 * @param {string[][]} queries
 * @return {number[]}
 */
var calcEquation = function(equations, values, queries) {
    const graph = new Map();
    for (let i = 0; i < equations.length; i++) {
        const [a, b] = equations[i];
        const v = values[i];
        if (!graph.has(a)) graph.set(a, new Map());
        if (!graph.has(b)) graph.set(b, new Map());
        graph.get(a).set(b, v);
        graph.get(b).set(a, 1 / v);
    }

    const dfs = (start, end, visited) => {
        if (!graph.has(start)) return -1;
        if (graph.get(start).has(end)) return graph.get(start).get(end);
        visited.add(start);
        for (const [n, rate] of graph.get(start)) {
            if (!visited.has(n)) {
                const sub = dfs(n, end, visited);
                if (sub !== -1) return rate * sub;
            }
        }
        return -1;
    };

    const res = [];
    for (const [c, d] of queries) {
        if (!graph.has(c) || !graph.has(d)) {
            res.push(-1.0);
            continue;
        }
        if (c === d) {
            res.push(1.0);
            continue;
        }
        const ans = dfs(c, d, new Set());
        res.push(ans);
    }
    return res;    
};