import PromptSync from "prompt-sync";
let arr = PromptSync()("Enter the arr : ")
let res = [];
for(let i = 0 ; i < arr.length ; i++ ){
    let demo = arr[i];
    if(res[demo]){
        res[demo]++;
    }
    else{
        res[demo] = 1;
    }
}
console.log(res);