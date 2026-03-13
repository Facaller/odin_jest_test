function reverseString (string) {
    let reversedString = '';
    const reverseArray = [];
    for (let i = string.length -1; i >= 0; i--) {
        reverseArray.push(string.charAt(i));
    }
    return reversedString = reverseArray.join('');
}

console.log(reverseString('Please'));