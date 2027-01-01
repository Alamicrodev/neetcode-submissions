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
    maxPathSum(root: TreeNode | null): number {
     
       let sumMaxPath = -Infinity; 
 
       function maxPath(node: TreeNode| null) : number {
            let left = node.left? maxPath(node.left) : 0;
            let right = node.right? maxPath(node.right) : 0; 
            
            sumMaxPath = Math.max(node.val, left+node.val, right+node.val, sumMaxPath, node.val+left+right)

        
            return Math.max(node.val, node.val+left, node.val+right)
       }      
     

        console.log(maxPath(root));

        return sumMaxPath

    }
}
