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
    function dfs(root){
        if(!root){
            return 0;
        }
        return 1 + Math.max(dfs(root.left) , dfs(root.right));
    }
    if(!root) return true;
    let lefttree = dfs(root.left);
    let righttree = dfs(root.right);
    if(Math.abs(lefttree - righttree) > 1) return false;
    return isBalanced(root.left) && isBalanced(root.right);
};