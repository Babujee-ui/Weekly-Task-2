import PromptSync from "prompt-sync";
let arr = PromptSync()("Enter the arr : ")
let res = 1;
for(let i = 0 ; i < arr.length ; i++){
    if(arr[i] == 0 ){
        // res*=1;
        continue;
    }
    else{
        res*=arr[i];
    }
}
console.log(res);