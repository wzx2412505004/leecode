/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {
const adj = new Array(numCourses).fill(0).map(() => []);
    for (const [a, b] of prerequisites) {
        adj[b].push(a);
    }

    const visited = new Array(numCourses).fill(0);

    const dfs = (course) => {
        if (visited[course] === 1) return false;
        if (visited[course] === 2) return true;  

        visited[course] = 1;
        for (const next of adj[course]) {
            if (!dfs(next)) {
                return false;
            }
        }
        visited[course] = 2;
        return true;
    };

    for (let i = 0; i < numCourses; i++) {
        if (!dfs(i)) {
            return false;
        }
    }

    return true;    
};