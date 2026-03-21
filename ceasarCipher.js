function ceasarCipher (string, key) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    let stringCipher = '';
    let index = 0;

    for (let i = 0; i < string.length; i++) {
        index = alphabet.indexOf(string[i]) + key;
        index = (index + alphabet.length) % alphabet.length
        stringCipher += alphabet[index];
    }
    return stringCipher
}

console.log(ceasarCipher('abc', -40))