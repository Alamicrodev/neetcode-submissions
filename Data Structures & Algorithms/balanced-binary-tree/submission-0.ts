/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root: TreeNode | null): boolean {
         
         let flag = true

         function dfs(node: TreeNode | null) {
            if (node == null) return 0; 
            
            let left = dfs(node.left); 
            let right = dfs(node.right);

            if (Math.abs(left - right) > 1) {
                flag = false
            } 
              return 1+Math.max(left, right); 
         }
       
       dfs(root)
       return flag
    }
}
