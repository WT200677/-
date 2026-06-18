/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function(preorder, inorder) {
    const valToIdx = new Map();
    const n = inorder.length;
    for(let i = 0; i < n; i++) {
        valToIdx.set(inorder[i], i);
    }

    const build = (pL, pR, iL, iR) => {
        if(pL > pR) return null;
        // 当前根
        const rootVal = preorder[pL];
        const root = new TreeNode(rootVal);
        const mid = valToIdx.get(rootVal);
        const leftSize = mid - iL;
        // 左子树：前序 [pL+1, pL+leftSize]  中序 [iL, mid-1]
        root.left = build(pL + 1, pL + leftSize, iL, mid - 1);
        // 右子树：前序 [pL+leftSize+1, pR] 中序 [mid+1, iR]
        root.right = build(pL + leftSize + 1, pR, mid + 1, iR);
        return root;
    };

    return build(0, n - 1, 0, n - 1);
};