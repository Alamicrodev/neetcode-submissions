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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    
    isSameTree(rootA : TreeNode | null, rootB : TreeNode | null) : Boolean {
          if (rootA == rootB) {
            return true; 
          }

          if (rootA == null || rootB == null) {
               return false; 
          }
          
          if (rootA.val != rootB.val) {
            return false; 
          }

          let left = this.isSameTree(rootA.left, rootB.left);
          let right = this.isSameTree(rootA.right, rootB.right); 

          if (left && right) {
            return true 
          }
          else {
            return false 
          }
      }


    isSubtree(root: TreeNode | null, subRoot: TreeNode | null): Boolean {
      
    if (root == null && subRoot == null) {
        return true
    }
    else if (root != null && subRoot == null) {
        return true
    }
    else if (root == null && subRoot != null) 
    {
        return false 
    }

   
    if (this.isSameTree(root, subRoot)) return true 

       let left = this.isSubtree(root.left, subRoot); 
       let right = this.isSubtree(root.right, subRoot); 

       if (left || right) {
        return true 
       } 
       else {
        return false
       }

    }
}
