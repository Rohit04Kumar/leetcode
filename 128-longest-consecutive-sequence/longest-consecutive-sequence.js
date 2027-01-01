/**
 * @param {number[]} nums
 * @return {number}
 */
const longestConsecutive = (nums) => {
    const numSet = new Set(nums);
    let longest = 0;

    for (let num of numSet) {

        if (!numSet.has(num - 1)) {

            let currentNum = num;
            let currentCount = 1;

            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentCount++;
            }

            longest = Math.max(longest, currentCount);
        }
    }

    return longest;
};