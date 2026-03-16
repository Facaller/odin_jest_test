Why keeping it simple is better here

For this project the learning objectives are typically:

Writing pure functions

Practicing string manipulation

Understanding edge cases

Writing Jest tests

Adding a configurable alphabet introduces extra complexity like:

validating the alphabet

handling duplicates

deciding whether uppercase/lowercase are separate alphabets

handling characters not in the alphabet

All of that distracts from the actual goal.

A simple internal English alphabet is completely acceptable and expected for this assignment.

Recommended mental approach

Think of the algorithm as a sequence of small steps.

1. Process the string character-by-character

Your function should examine each character individually.

So conceptually:

Take the input string

Transform each character

Combine them back into a string

2. Determine if the character should be shifted

Ask yourself:

Is it a letter?

Is it uppercase or lowercase?

Most implementations:

shift letters

leave punctuation and spaces unchanged

Example idea:

"Hello, World!"

The comma and exclamation mark stay the same.

3. Convert the letter into a position

Once you know a character is a letter:

Think of the alphabet as:

a b c d ... z
0 1 2 3 ... 25

You need to find where the letter lives in that range.

4. Apply the shift

Then conceptually:

new_position = current_position + key

But you must wrap if you go past the end.

5. Wrap around the alphabet

This is the important concept:

Your positions must always stay within 0–25.

So when the shift goes beyond the end, it loops back to the beginning.

Example:

z + 1 → a
y + 3 → b

This is handled mathematically with modulo arithmetic.

6. Convert the new position back to a letter

Once you have the shifted position, you convert it back into a character and append it to your result.

A useful edge case to think about

Your tests will likely include negative shifts.

Example:

key = -1
b → a
a → z

So your wrap-around logic needs to work in both directions.

What your function conceptually does
for each character in string:
    if it's a letter:
        find its alphabet position
        shift by key
        wrap around alphabet
        convert back to letter
    else:
        keep character unchanged
One final hint (important for Jest tests)

Most Odin solutions also ensure that:

uppercase stays uppercase

lowercase stays lowercase

Example:

ceasarCipher("Hello", 1)
→ "Ifmmp"

✅ My recommendation for this project:

Keep the function signature exactly as you have it:

ceasarCipher(string, key)

Use a fixed English alphabet internally.

That keeps the implementation focused and the tests easier to write.