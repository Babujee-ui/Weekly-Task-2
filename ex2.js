import PromptSync from "prompt-sync";
let str = PromptSync()("Sentence : ") ;
let longest = "";
let curr = "";
for (let i = 0; i < str.length; i++) {
    let demo = str[i];
    if (demo !== " ") {
        curr = curr + demo;
    } else {
        if (curr.length > longest.length) {
            longest = curr;
        }
        curr = "";
    }
}
if (curr.length > longest.length) {
    longest = curr;
}
console.log(longest);