/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
var isSameTree = function(p, q) {
    // 都为空
    if (!p && !q) return true;
    // 一空一非空
    if (!p || !q) return false;
    // 当前值相等，递归校验左右子树
    return p.val === q.val && isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
};