// import promptSync from "prompt-sync";

// const name = promptSync()("Enter the String");

// console.log("Hello " + name);

const a = "aaabbcccddda";
let op = "";
for (let i = 0; i < a.length; i++) {
    if (a[i] !== a[i - 1]) {
        op += a[i];
    }
}
console.log(op); 