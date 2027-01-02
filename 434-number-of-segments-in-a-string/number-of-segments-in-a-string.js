/**
 * @param {string} s
 * @return {number}
 */
var countSegments = function(s) {
    return s.replace(/\s+/g, ' ').split(' ').filter(item => item !== '').length
};