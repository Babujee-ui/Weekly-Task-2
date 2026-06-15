import PromptSync from "prompt-sync";
let arr = PromptSync()("Enter the arr : ")
let n = 2;
let res = [];
for (let i = 0; i < arr.length; i += n) {
    let temp = [];
    for (let j = i; j < i+n && j < arr.length; j++) {
        temp[temp.length] = arr[j];
    }
    res[res.length] = temp;
}
console.log(res);