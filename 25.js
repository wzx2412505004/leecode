/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var reverseKGroup = function(head, k) {
    // 虚拟头节点，统一处理头节点翻转逻辑
    const dummy = new ListNode(0, head);
    let pre = dummy;

    while (true) {
        // 1. 找到当前组末尾节点，判断是否还有k个节点
        let tail = pre;
        for (let i = 0; i < k; i++) {
            tail = tail.next;
            if (!tail) return dummy.next; // 不足k个直接返回
        }
        const start = pre.next; // 当前组起始节点
        const nextGroup = tail.next; // 下一组起点

        // 2. 翻转 [start, tail] 区间链表
        let prev = null;
        let cur = start;
        while (cur !== nextGroup) {
            const temp = cur.next;
            cur.next = prev;
            prev = cur;
            cur = temp;
        }

        // 3. 拼接翻转后的组：pre连新头，原头连下一组
        pre.next = tail;
        start.next = nextGroup;

        // 4. pre移动到当前组原起点，作为下一组的前驱
        pre = start;
    }
};