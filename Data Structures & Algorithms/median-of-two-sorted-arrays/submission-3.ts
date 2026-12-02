class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1: number[], nums2: number[]): number {
      
       let length = nums1.length+nums2.length; 
       let half = Math.floor(length/2)   
       
       let A = nums1; 
       let B = nums2; 
        
       if (B.length < A.length) {
           [A, B] = [B, A]
       }
       
       let l = 0; 
       let r = A.length-1; 

       while(true) {
           let i = Math.floor((l + r)/2)
           let j = half-i-2
           
           let leftA = A[i] == undefined? -Infinity : A[i]
           let rightA = A[i+1] == undefined? +Infinity : A[i+1]
           let leftB = B[j] == undefined? -Infinity : B[j]
           let rightB = B[j+1] == undefined? +Infinity : B[j+1]

           if (leftA <= rightB && leftB <= rightA ) {
               if (length%2 == 0){
                  return (Math.max(leftA, leftB)+Math.min(rightA, rightB))/2
               }
               else {
                  return Math.min(rightA, rightB)
               }
           } 
           //binary search part 
           else if (leftA > rightB) {
                r = i-1  
           }
           else {
                l = i+1
           }



       }



    }
}
