function ceasarCipher (string, key) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    let stringCipher = '';
    const keyVal = key % alphabet.length;
    let index = 0;
//transform inside the loop, don't create separate function
    for (let i = 0; i < string.length; i++) {
        index = alphabet.indexOf(string[i]) + keyVal;
        index = (index + alphabet.length) % alphabet.length
        stringCipher += alphabet[index];
    }
    return stringCipher
}

console.log(ceasarCipher('abc', 3))