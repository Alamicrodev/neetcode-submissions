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
    
    isValid(node: TreeNode | null, gt : number | null = -Infinity, lt: number | null = +Infinity): boolean {
            if (node == null) {
                return true
            }
               
            let left = this.isValid(node.left, gt, node.val)
            let right = this.isValid(node.right, node.val, lt)

            if (node.val > gt && node.val < lt) {
                 return (left && right)
            }
            else {
                return false; 
            }


    }

    isValidBST(root: TreeNode | null): boolean {
         return this.isValid(root)
    }
}
