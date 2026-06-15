import PromptSync from "prompt-sync";
let num =PromptSync()("Enter the number : ") ;
let res = [];
let indx = 0;

while (num > 0) {
    res[indx] = num % 10;
    num = (num - (num % 10)) / 10;
    indx++;
}
// console.log(res);

for (let i = 0; i < indx / 2; i++) {
    let temp = res[i];
    res[i] = res[indx - 1 - i];
    res[indx - 1 - i] = temp;
}

console.log(res);