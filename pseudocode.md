Now, let’s probe your logic a bit

Look at this condition:

if (index > alphabet.length -1) {
    index %= alphabet.length
}

Ask yourself:

1. When does wrapping happen?

Only when index > 25

2. What about this case?
ceasarCipher('a', -1)

Walk it through manually:

'a' → index 0

0 + (-1) → -1

Now ask:

Does your if condition run?

⚠️ Hidden issue #1: Negative values

Right now:

Your code handles overflow (too big) ✅

But not underflow (negative) ❌

⚠️ Hidden issue #2 (more subtle)

Even for positive numbers:

Why only apply % sometimes?

Think about this:

% already keeps numbers in range

So do you actually need the if at all?

🔍 Thought experiment

What happens if you always do:

index = (something) % 26

Does that:

Break anything?

Or simplify your logic?

⚠️ The “gotcha” with JavaScript

You already touched it earlier, but now it matters:

-1 % 26 === ?

It’s not what most people expect.

So the real question becomes:

How do you force a negative result back into the 0–25 range?

🧭 Your next step (perfect TDD move)

Write failing tests for:

ceasarCipher('a', -1)   // should wrap to 'z'
ceasarCipher('abc', -3)

Then adjust your formula so:

It works for both positive and negative keys

Without needing conditionals if possible

💬 One small design question (for later)

Right now you're doing:

alphabet.indexOf(string[i])

Ask yourself (don’t change it yet):

What happens if the character isn’t in the alphabet?

Examples:

'H'

'!'

' '

That’s your next layer after wrapping 😉