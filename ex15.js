function demoChecker(str) {
    let arr = [];
    for (let ch of str) {
        if (ch === '(' || ch === '{' || ch === '[') {
            arr[arr.length] = ch; 
        } 
        else {
            let last = arr[arr.length - 1];
            if ((ch === ')' && last === '(') ||(ch === '}' && last === '{') || (ch === ']' && last === '[')) {
                arr.length--; 
            } else {
                return false;
            }
        }
    }
    return arr.length === 0;
}
console.log(demoChecker("{[()]}")); 