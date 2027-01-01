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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root: TreeNode | null): string {
        
        let preorderString = ""

        function preorder(node: TreeNode | null) {
             if (node == null) {
                preorderString += "N,"
                return
             }
             
             preorderString += node.val.toString()+","
             preorder(node.left)
             preorder(node.right)
             return
        }
        preorder(root); 
        
        return preorderString
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data: string): TreeNode {
        let preorder = data.substring(0,data.length-1).split(",")
        let index = 0; 

        function build(): TreeNode {
            if (preorder[index] == "N") {
                index++;
                return null 
            }  

            let node = new TreeNode(Number(preorder[index++])); 
            node.left = build()
            node.right = build()
            return node
        }


        return build();
    }
}
