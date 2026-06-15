import PromptSync from"prompt-sync";
const arr1=PromptSync()("Enter the arr1 : ");
const arr2=PromptSync()("Enter the arr2 : ");
let res = [];
 let indx =0;
for(let i = 0 ; i < arr1.length ; i++){
    for(let j = 0 ; j < arr2.length ; j++){
        if(arr1[i] == arr2[j]){
            res[indx] = arr2[j]
            indx++;
        }
        else{
            continue;
            indx++;
        }
    }
}
console.log(res);


