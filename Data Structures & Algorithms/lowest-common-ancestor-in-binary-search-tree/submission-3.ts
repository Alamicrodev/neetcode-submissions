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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    
    doesExist(node: TreeNode | null, s: TreeNode | null) {
        if (s == null) {
            return true 
        }
        if (node == null) {
            return false
        }
        
        if (s == node) {
            return true
        }
        else if (node.val > s.val) {
            return this.doesExist(node.left, s); 
        }
        else if (node.val < s.val) {
            return this.doesExist(node.right, s)
        }
    }
    
    bothExist(node: TreeNode | null, p: TreeNode | null, q: TreeNode | null) {
              if (node == null && p == null && q == null) {
               return true 
            }
             else if (node == null && (p != null || q != null))      {
              return false 
            }
   
            if (this.doesExist(node, p) && this.doesExist(node, q)){
                 return true 
            }
          
           return false
    }


    lowestCommonAncestor(
        root: TreeNode | null,
        p: TreeNode | null,
        q: TreeNode | null, 
    ) {
       
       if (this.bothExist(root, p, q) != true) {
          return null
       }

       let ans = root
       let node = root
       
       while ( true ) {
         let left = this.bothExist(node.left, p, q);
         let right = this.bothExist(node.right, p, q); 
         
         if (left == true) {
            ans = node.left;
            node = node.left; 
         }
         else if (right == true) {
             ans = node.right;
             node = node.right; 
         }
         else {
            break
         }
        }

       return ans
    }
}
