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
     * @return {number}
     */
    diameterOfBinaryTree(root: TreeNode | null): number {
      
      let res = 0 
      
      function dfs(node: TreeNode | null) {
         if (node == null) {
            return 0
         }
         
         let left  =  dfs(node.left); 
         let right =  dfs(node.right); 
         
         res = Math.max(res, left+right)

         return 1+Math.max(left, right)  
      }

      dfs(root); 
      return res;        
    }
}
