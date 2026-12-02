class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
           
        //-1, 0, 2, 4, 6, 8
        // l              r   

        let left = 0;
        let right = nums.length-1;

        while (left <= right) {
            let midpoint = Math.floor((left+right)/2) 

            if (nums[midpoint] == target) {
                return midpoint
            }
            
            if (nums[midpoint] < target) {
                 left = midpoint+1;
            }
            else {
                 right = midpoint-1; 
            }  
        }  

         return -1; 
    }
}
