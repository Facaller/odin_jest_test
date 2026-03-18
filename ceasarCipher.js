function ceasarCipher (string, key) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const stringCipher = '';
    let index = 0;

    for (let i = 0; i < string.length; i++) {
        if (alphabet.indexOf(string[i]) !== -1) {
            index = alphabet.indexOf(string[i]) + key;    
            stringCipher += index
        }
        console.log(index);
        return stringCipher;
    }
}

console.log(ceasarCipher('Hello', 1))