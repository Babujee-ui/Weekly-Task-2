import PromptSync from "prompt-sync";
let str = PromptSync()("Enter a string : ")
let sum = 0;
let temp = "";
for(let i = 0 ; i < str.length ; i++){
    let demo = str[i];
    if(demo >= '0' && demo <= "9"){
        temp = temp + demo;
    }
    else{
        if(temp !== ""){
            sum = sum + (temp - 0);
            temp ="";
        }
    }
}
if(temp !== ""){
    sum = sum + (temp - 0);
}
console.log(sum);