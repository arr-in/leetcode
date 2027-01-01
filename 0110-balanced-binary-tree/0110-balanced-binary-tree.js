/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isBalanced = function(root) {
    function depth(root){
        if(!root) return 0;
        return 1 + Math.max(depth(root.left) , depth(root.right));
    }
    if(!root) return true;
    let leftsubtree = depth(root.left);
    let rightsubtree = depth(root.right);
    if((Math.abs(leftsubtree - rightsubtree)) > 1) return false;
    return isBalanced(root.left) && isBalanced(root.right);
};