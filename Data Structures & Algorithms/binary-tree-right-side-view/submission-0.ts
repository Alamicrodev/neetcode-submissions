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
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        
        if (root == null) {
            return []
        }


         let myQ : [TreeNode, number][]  = [[root, 0]]
         let index = 0; 
         let preOutput = []

         while (index < myQ.length) {
             
             let node = myQ[index][0]
             let depth = myQ[index][1]
             
             if (node.left != null){
                 myQ.push([node.left, depth+1]);
             }
             if (node.right != null) {
                myQ.push([node.right, depth+1]); 
             }
             
             if (depth >= preOutput.length) {
                 preOutput.push([]);
             }
             preOutput[depth].push(node.val);
            
              index++; 
         }
         
         let output = []
         for (let level of preOutput) {
            output.push(level[level.length-1])
         } 
           
         return output; 

    }
}
