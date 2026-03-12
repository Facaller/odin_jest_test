export function capitalize (string) {
    if (typeof string !== 'string' || string === '') {
        throw new Error('Input must be a non-empty string')}
    
    const capitalized = string.charAt(0).toUpperCase() + string.slice(1);
    return capitalized
}