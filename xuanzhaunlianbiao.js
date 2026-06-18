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
var rotateRight = function(head, k) {
    // 空链表或单节点直接返回
    if (!head || !head.next || k === 0) return head;

    let cur = head;
    let len = 1;
    // 走到尾节点，统计长度，构建环
    while (cur.next) {
        cur = cur.next;
        len++;
    }
    cur.next = head; // 首尾相连成环

    k = k % len; // 简化旋转次数
    let step = len - k;
    let newTail = head;
    // 找到新尾节点
    for (let i = 1; i < step; i++) {
        newTail = newTail.next;
    }
    const newHead = newTail.next;
    newTail.next = null; // 断环
    return newHead;
};