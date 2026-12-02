class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1: number[], nums2: number[]): number {
      
      
       if (nums1.length == 0 || nums2.length == 0) {
            let numse = nums1.length == 0? nums2: nums1; 

            if (numse.length % 2 == 0) {
                 // 1,2,3,4,5,6
                 return   (numse[numse.length/2]+numse[numse.length/2-1])/2
            }
            else 
                // 1,2,3,4,5
                return numse[Math.floor(numse.length/2)]
       }

       //[1,3]
       //[2,4]
       // length = 4, half = 2 
       //  i = 1, j = -1
       // leftA = 1, leftB = 2, rightA = 3, rightB = 4 
       
       // [1, 2]
       // [3]
       // length = 3, half = 1
       // i = 0, j = -1

       //[1]
       //[2,3,4,5,6,7,8,9,10]
       //length = 10, half=5
       //i = 2, j = 1



       let length = nums1.length + nums2.length; 
       let half = Math.floor(length/2);    //size of 1 partition 

       let A = nums1; 
       let B = nums2; 

       if (A.length > B.length) {
            A = nums2; 
            B = nums1; 
       }
       else {
            A = nums1; 
            B = nums2; 
       }

       let l = 0 
       let r = A.length-1; 
       
       while (true) {
          let i = Math.floor((l+r)/2);  //index position of the smaller array 
          let j = half - i - 2;      //index of the second array
         
         let leftA = nums1[i] != undefined? nums1[i] : -Infinity 
         let leftB = nums2[j] != undefined? nums2[j] : -Infinity
         let rightA = nums1[i + 1] != undefined? nums1[i+1] : +Infinity   
         let rightB = nums2[j + 1] != undefined? nums2[j+1] : +Infinity
        
         console.log(leftA, leftB)
         console.log(rightA, rightB)


         if (leftA <= rightB && leftB <= rightA) {
             if (length%2 !== 0) {
                console.log("this happend")
                return Math.min(rightA, rightB)
             }
             else {
                 console.log(leftA, leftB)
                 console.log(rightA, rightB)
                return (Math.max(leftA, leftB) + Math.min(rightA, rightB))/2  
             }
         }
         else if (leftA > rightB) {
            r = i-1;
         } 
         else {
            l = i+1
         }
       }





      
      // [1, 3]
      //  r  l    = 3 
      // [2, 4]                = 3+2 / 2 = 2.5
      //  q  p      = 2              
      // [1, 2, 3, 4 ]
      //  p     m   q     
      


      //  [1,2]   = 2 
      //     lr
      //  [3]     = 3     
      // q p
      //  [1, 2 , 3]
      //      p   q




    }
}
