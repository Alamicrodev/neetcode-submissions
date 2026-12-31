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
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] { 
        
         if (root == null) {
           return []
         }


          let myQ : [TreeNode, number][]= [[root, 0]]
          let index = 0  
          let output = []

          while(index < myQ.length) {  
             let node : TreeNode =  myQ[index][0]; 
             let depth : number = myQ[index][1]; 

             if (node.left != null) {
                  myQ.push([node.left, depth+1])
             }
             if (node.right != null) {
                myQ.push([node.right, depth+1])
             }

             if (depth >= output.length) {
                output.push([])
             }
             output[depth].push(node.val);
             index++; 
          }


          
         return output
               
    }
}
