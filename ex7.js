import PromptSync from "prompt-sync";
let str = PromptSync()("Enter the word : ")
let demo =[];
for(let i = 0 ; i < str.length ; i++){
    let temp = str[i];
    demo[temp] = (demo[temp] || 0 ) + 1;
}
let res = -1;
for(let i = 0 ; i < str.length ; i++){
    let temp = str[i];
    if(demo[temp] === 1){
        res = temp;
        break ; 
    }
}
console.log(res);