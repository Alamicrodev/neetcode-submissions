class TimeMap {
    private keyStore: Map<string, [number, string][]>;

    constructor() {
        this.keyStore = new Map();
    }

     //  alice : "happy"
     //  james : "truckard"
     //  alice : [[2, "sad"], [3, "happy"], [5, "james"]; 

     // 2, 3, 4, 5, 7, 9
     // T  T  T  T  F  F     <=6
     // F  F  F  F  T  T      >5
     // l     m        r 
     //          l  m  r
     //          l  r 
     //           

     //  T < N 

     // [1, happy]         "<="" 
     // [1, happy], [3, sad]
     //     T          F
     //   l  m          r
     //      

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        if (this.keyStore.has(key)){
            this.keyStore.get(key).push([timestamp, value]);
        } 
        else {
            this.keyStore.set(key, [[timestamp, value]]);
        }     
    }
    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    
    getClosestTimestampVal(searchArray: [number, string][], timestamp: number ) {
        let left = 0; 
        let right = searchArray.length-1; 
        
        // console.log(left, right);
        // console.log(searchArray, timestamp);
    

        while (left <= right) {
            let midpoint = left + Math.floor((right-left)/2)
            if (searchArray[midpoint][0] == timestamp) {
                return searchArray[midpoint][1]
            }
            if (searchArray[midpoint][0] < timestamp) {
                 left = midpoint + 1 
            }
            else {
                right = midpoint - 1
            }
        }
         
         if (left == 0) {
            if (timestamp < searchArray[left][0]) {
                return ""
            }
            return searchArray[left][1]
         }
         
        //  console.log(searchArray[left-1][1], left)
         if (timestamp < searchArray[left-1][0]) {
                return ""
            }
         return searchArray[left-1][1] 
    }

    get(key: string, timestamp: number): string {
        let searchArray = this.keyStore.get(key);
        // console.log(searchArray, timestamp);
        if (searchArray === undefined) return "" 
         
         return this.getClosestTimestampVal(searchArray, timestamp)
    }
}
