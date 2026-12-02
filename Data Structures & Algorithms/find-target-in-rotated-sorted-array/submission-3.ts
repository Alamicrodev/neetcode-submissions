class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    binarySearch(nums: number[], l: number, r : number, target: number): number {   
        
         let midPoint = Math.floor(l+r/2)
           while(l <= r) {
                 if (target == nums[midPoint]) {
                    return midPoint; 
                 }  
                 if (target > nums[midPoint]) {
                     l = midPoint+1; 
                 }
                 else {
                    r = midPoint-1; 
                 }
                  midPoint = Math.floor((l+r)/2)
              }
         
              return -1; 
    }

    search(nums: number[], target: number): number {
        //it was rotated enough to bring back the array to the initial position. So simple binary search.       
        if (nums[0] < nums[nums.length-1]) {
              return this.binarySearch(nums, 0, nums.length-1, target)
        }
        

        //if rotated any other way 
        // [3,4,5,6,1,2], we will esentially have two binary searches to complete one from 3-6 another from 1-2 or depending on the cases. 
        // we have to figure out the separation point.  
        // [3,4,5,6,1,2]   
        //  l   m     r    nums[m] > num[l]  
        //      l m   r    nums[m] > nums[l]
        //        l m r    nums[m] > nums[l]     
        //        k          
        // [4,5,6,7,8,1,2,3]
        //  l     m       r 
        //        l   m   r
        //        l m r
        //          l r   


         let left = 0; 
         let right = nums.length-1; 
         let midpoint = Math.floor((left+right)/2)
         while (left < right) {
             if (nums[midpoint] > nums[left]) {
                left = midpoint
             }
             else  {
                right = midpoint 
             }
             midpoint = Math.floor((left+right)/2)
         } 

         let separator = left; 

         let res = this.binarySearch(nums, 0, separator, target)
         if (res == -1) {
                res = this.binarySearch(nums, separator+1, nums.length-1, target)
         } 


         return res

    }
}
