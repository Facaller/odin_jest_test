function ceasarCipher (string, key) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    let stringCipher = '';
    let index = 0;

    for (let i = 0; i < string.length; i++) {
        index = alphabet.indexOf(string[i]) + key;
        if (index > alphabet.length -1) {
            index %= alphabet.length
        }
        stringCipher += alphabet[index];
    }
    return stringCipher
}

console.log(ceasarCipher('xyz', 3))