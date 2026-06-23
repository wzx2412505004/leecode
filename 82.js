/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function(head) {
    // 虚拟头节点，处理开头就重复的情况
    const dummy = new ListNode(0, head);
    let cur = dummy;
    while (cur.next && cur.next.next) {
        // 发现存在重复值
        if (cur.next.val === cur.next.next.val) {
            let dupVal = cur.next.val;
            // 删除所有等于dupVal的节点
            while (cur.next && cur.next.val === dupVal) {
                cur.next = cur.next.next;
            }
        } else {
            // 无重复，向后移动
            cur = cur.next;
        }
    }
    return dummy.next;
};