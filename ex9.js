import PromptSync from "prompt-sync";
let arr = PromptSync()("Enter the arr : ")
let k = 2; 
let n = arr.length;
k = k%n;
let res = [];
let indx = 0;
for(let i = n - k ; i < n ;i++){
    res[indx] = arr[i];
    indx++;
}
for(let i = 0 ; i < n - k; i++){
    res[indx] = arr[i];
    indx++;
}
console.log(res);