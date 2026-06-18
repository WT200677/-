/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number} n
 * @return {TreeNode[]}
 */
var generateTrees = function(n) {
    if (n === 0) return [];

    const build = (l, r) => {
        const res = [];
        if (l > r) {
            res.push(null);
            return res;
        }
        // 枚举根节点
        for (let mid = l; mid <= r; mid++) {
            const left = build(l, mid - 1);
            const right = build(mid + 1, r);
            // 组合所有左右子树
            for (const lNode of left) {
                for (const rNode of right) {
                    const root = new TreeNode(mid);
                    root.left = lNode;
                    root.right = rNode;
                    res.push(root);
                }
            }
        }
        return res;
    };

    return build(1, n);
};