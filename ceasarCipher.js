export function ceasarCipher (string, key) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    let stringCipher = '';
    const keyVal = key % alphabet.length;

    for (let i = 0; i < string.length; i++) {
        let index = alphabet.indexOf(string[i].toLowerCase()) + keyVal;
        index = (index + alphabet.length) % alphabet.length
        
        let finalChar = string[i] === string[i].toUpperCase()
            ? alphabet[index].toUpperCase()
            : alphabet[index];

        stringCipher += finalChar;
    }
    return stringCipher
}

console.log(ceasarCipher('abc', 3))