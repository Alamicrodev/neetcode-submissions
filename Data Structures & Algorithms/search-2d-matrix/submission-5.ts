class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */


    searchMatrix(matrix: number[][], target: number): boolean {

     // 1, 2, 4, 8 
     // 10, 11, 12, 13 
     // 14, 20, 30, 40 

     // 1, 10 , 14      target=11       
     // l   m    r     m<target?, m = 4/2 = 2  
     //          lr      
     //     r    ml              
      
      let left = 0; 
      let right = matrix.length-1; 

      while (left <= right) {
          let mid = Math.floor((left+right)/2); 
          if (matrix[mid][0] == target) {
               return true 
          }
          if (matrix[mid][0] < target) {
              left = mid+1; 
          }
          else {
              right = mid-1; 
          }
      }
        

      let subarray = matrix[left-1]; 
      if (subarray == undefined) {
        return false; 
      } 
      let l = 0; 
      let r = subarray.length-1;  

      
      while(l <= r) {
          let midpoint = Math.floor((l+r)/2); 
          if (subarray[midpoint] == target) {
                return true; 
          }
          if (subarray[midpoint] < target) {
              l = midpoint+1; 
          }
          else {
              r = midpoint-1;  
          }
      }

       return false; 
    }
}
