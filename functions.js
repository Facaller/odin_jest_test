export function capitalize (string) {
    if (string == null) throw new Error;
    
    const capitalized = string.charAt(0).toUpperCase() + string.slice(1);
    return capitalized
}