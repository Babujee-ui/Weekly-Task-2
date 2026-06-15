import promptsync from 'prompt-sync'; 
let input1 = promptsync()("Enter a string1: ");
let input2 = promptsync()("Enter a string2: ");
 
let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lower = "abcdefghijklmnopqrstuvwxyz";
 
let arr1 = [];
let arr2 = [];
let res = {};
let anagram = true;
 
for (let i = 0; i < input1.length; i++) {
    if (input1[i] !== " ") {
        let ch = input1[i];
 
        for (let j = 0; j < upper.length; j++) {
            if (ch == upper[j]) {
                ch = lower[j];
                break;
            }
        }
 
        arr1[arr1.length] = ch;
    }
}
 
for (let i = 0; i < input2.length; i++) {
    if (input2[i] !== " ") {
        let ch = input2[i];
 
        for (let j = 0; j < upper.length; j++) {
            if (ch == upper[j]) {
                ch = lower[j];
                break;
            }
        }
 
        arr2[arr2.length] = ch;
    }
}
 
if (arr1.length !== arr2.length) {
    anagram = false;
}
 
if (anagram) {
    for (let i = 0; i < arr1.length; i++) {
        if (res[arr1[i]]) {
            res[arr1[i]] += 1;
        } else {
            res[arr1[i]] = 1;
        }
    }
 
    for (let i = 0; i < arr2.length; i++) {
        if (!res[arr2[i]]) {
            anagram = false;
            break;
        }
 
        res[arr2[i]] -= 1;
    }
}
 
console.log(anagram);