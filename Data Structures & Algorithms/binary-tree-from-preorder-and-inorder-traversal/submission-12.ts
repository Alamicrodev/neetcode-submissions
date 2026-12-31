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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder: number[], inorder: number[]): TreeNode {
          
          let preorderIndex = 0; 
          let inorderMap = new Map()
          inorder.forEach((v, i) => { inorderMap[v] = i});

        function build(left : number, right : number): TreeNode {
             
                    if (left>right) {
                    return null 
                }
                
                let root : TreeNode = new TreeNode(preorder[preorderIndex++]); 
                let midpoint = inorderMap[root.val]
                root.left = build(left, midpoint-1)
                root.right = build(midpoint+1, right)
                
                return root

        }
         
      return build(0, inorder.length-1); 
    }
}
