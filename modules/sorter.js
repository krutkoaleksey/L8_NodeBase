/**
 * Sorts an array of strings alphabetically, ignoring spaces.
 * @param {string[]} arr - The array of strings to sort.
 * @returns {string[]} A new array with the sorted strings.
 * @throws {Error} If the input is not an array of strings.
 */
function sortStrings(arr) {
    if (!Array.isArray(arr)) {
        throw new Error("Input must be an array of strings");
    }
    return [...arr].sort((a, b) => {
        const cleanA = String(a).replace(/\s/g, '');
        const cleanB = String(b).replace(/\s/g, '');
        return cleanA.localeCompare(cleanB);
    });
}

module.exports = sortStrings;