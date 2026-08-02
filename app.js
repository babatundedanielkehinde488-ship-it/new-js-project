     sentence = prompt("Enter a sentence ending with a full stop: ");

let character_count = 0;
let word_count = 1;
let vowel_count = 0;

for (let character of sentence) {
    character_count += 1;

    if (character === " ") {
        word_count += 1;
    }

    if ("aeiou".includes(character.toLowerCase())) {
        vowel_count += 1;
    }
}

console.log("Length:", character_count);
console.log("Words:", word_count);
console.log("Vowels:", vowel_count);