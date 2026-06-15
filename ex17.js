
// const expression = "2 + 3 * (4 - 1)"
import PromptSync from "prompt-sync";
let expression = PromptSync()("Enter the expression : ")
let index = 0;

function parse() {
  const nums = [];
  let num = 0;
  let sign = "+";
  
  while (index < expression.length) {
    let ch = expression[index];

    if (ch === " ") {
      index++;
      continue;
    }

    if (ch >= "0" && ch <= "9") {
      num = num * 10 + (ch.charCodeAt(0) - 48);
    }

    if (ch === "(") {
      index++;
      num = parse();
    }

    const isOperator = ch === "+" || ch === "-" || ch === "*" || ch === "/";

    if (isOperator || ch === ")" || index === expression.length - 1) {
      if (index === expression.length - 1 && !isOperator && ch !== ")") {
      }
      switch (sign) {
        case "+":
          nums.push(num);
          break;
        case "-":
          nums.push(-num);
          break;
        case "*":
          nums.push(nums.pop() * num);
          break;
        case "/":
          nums.push(nums.pop() / num);
          break;
      }

      num = 0;
      sign = ch;

      if (ch === ")") {
        break;
      }
    }

    index++;
  }

  let result = 0;
  for (const n of nums) {
    result += n;
  }
  return result;
}

console.log(expression,' -> ',parse());
