import PromptSync from "prompt-sync";
let str = PromptSync()("Enter the word : ");
let res = "";
let count = 1;
for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
        count++;
    } 
    else {
        res = res + str[i] + count;
        count = 1;
    }
}
console.log(res);