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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {
        //7 
        //6, 9 
        if (root !== null) {

            let left : TreeNode | null = root.left != null? this.invertTree(root.left) : null ;
            let right : TreeNode | null =  root.right != null? this.invertTree(root.right) : null ; 
            
            root.right = left; 
            root.left = right;   
            
            return root
        } 
        else 
        {
          return  root
        }
    

    }
}
