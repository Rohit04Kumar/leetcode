/**
 * @param {number[]} nums
 * @return {number}
 */
const majorityElement = (nums) => {
    const data = nums.reduce((acc, item) => {
        acc[item] = (acc[item] || 0) + 1;
        return acc;
    },{})

    const maxKey = Object.keys(data).reduce((a, b) => (data[a] > data[b] ? a : b));
    return Number(maxKey)
};