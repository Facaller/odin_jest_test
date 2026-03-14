export function reverseString (string) {
    if (typeof string !== 'string') {
        throw new Error('Input must be a string')
    }
    let reversedString = '';
    for (let i = string.length -1; i >= 0; i--) {
        reversedString += string[i];
    }
    return reversedString
}