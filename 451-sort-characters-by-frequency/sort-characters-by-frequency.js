/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function (s) {
    let freq = s.split('').reduce((acc, item) => {
        acc[item] = (acc[item] || 0) + 1;

        return acc;
    }, {})

    const sorted = Object.entries(freq).sort((a, b) => {
        return b[1] - a[1];
    })

    let result = ''
    sorted.forEach(item => result += item[0].repeat(item[1]))
    return result
};