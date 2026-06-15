let arr =[0, 1, "", "hi", null, 5];
let res = [];
let indx = 0;
// console.log(arr)
for(let i = 0 ; i < arr.length; i++){
    if(arr[i] === 0|| arr[i] === "" ||arr[i] === false ||arr[i] === null ||arr[i] === undefined || arr[i] === NaN ){
        continue;
        indx++;
    }
    else{
        res[indx] = arr[i];
        indx++;
    }
}
console.log(res);