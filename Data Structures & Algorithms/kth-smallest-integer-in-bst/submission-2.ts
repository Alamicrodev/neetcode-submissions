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
     * @param {number} k
     * @return {number}
     */
  

    kthSmallest(root: TreeNode | null, k: number): number {
        
        
        function traverse(node: TreeNode | null)  {
            if (node == null) {
                return null
            } 
            
                let left = traverse(node.left)
                if (left != null) return left  
                if (k == 1) return node.val
                k--; 
                return traverse(node.right)
        }

     
        return traverse(root); 
    }
}
