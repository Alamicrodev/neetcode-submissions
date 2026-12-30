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
    goodNodes(root: TreeNode | null): number {

          let myQ : [TreeNode, number][] = [[root, root.val]] 
          let index = 0 
          let count = 0 

          while (index < myQ.length) {
                
                let node = myQ[index][0]
                let max = myQ[index][1] 
                
                if (node.left != null) {
                    myQ.push([node.left, Math.max(max, node.left.val)]) 
                }
                if (node.right != null) {
                    myQ.push([node.right, Math.max(max, node.right.val)])
                }
                
                if (node.val >=  max) {
                      count++; 
                }
                index++; 
          }

           return count; 
    }
}
