function isObject(val) {
    return val !== null && typeof val === "object";
}
function deepEqual(obj1, obj2) {
    if (!isObject(obj1) && !isObject(obj2)) {
        return obj1 === obj2;
    }
    if (isObject(obj1) !== isObject(obj2)) {
        return false;
    }
    let count1 = 0;
    let count2 = 0;
    for (let key in obj1) count1++;
    for (let key in obj2) count2++;
    if (count1 !== count2) return false;
    for (let key in obj1) {

        if (!(key in obj2)) {
            return false;
        }

        if (!deepEqual(obj1[key], obj2[key])) {
            return false;
        }
    }

    return true;
}

let obj1 = { a: 1, b: { c: 2 } };
let obj2 = { a: 1, b: { c: 3 } };
console.log(deepEqual(obj1, obj2));