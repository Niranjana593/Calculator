let x = document.querySelector(".container");
let answer = document.querySelector(".answer");
let input = document.querySelector(".input")
let exp = "";
let b = "";
let operator = [];
let operands = [];
console.log(Array.from(x.children));
Array.from(x.children).forEach(e => {
    e.addEventListener("click", (e) => {
        let value = e.target.innerHTML;
        if (value === "+" || value === "-" || value === "*" || value === "/" || value === "%") {
            operator.push(value);
            operands.push(exp);
            exp = "";
            b += value;
            answer.innerHTML = answer.innerHTML + value;
        }
        else if (value == "AC") {
            operands.splice(0, operands.length);
            operator.splice(0, operator.length);
            answer.innerHTML = "";
            exp = ""
            input.innerHTML = "";
            b = "";
        }
        else if (value === "=") {
            operands.push(exp);
            result();
            const ans = operands[0];
            answer.innerHTML = ans;
            input.innerHTML = b;
            b = ""
        }
        else {
            exp += value;
            b += value;
            answer.innerHTML = b;
        }
    })
})

function calculate(a, b, op) {
    switch (op) {
        case "+": return parseFloat(a) + parseFloat(b);
        case "-": return parseFloat(a) - parseFloat(b);
        case "*": return parseFloat(a) * parseFloat(b);
        case "/": return parseFloat(a) / parseFloat(b);
    }
}
function result() {
    ["/", "*", "+", "-"].forEach((curropr) => {
        let i = 0;
        while (i < operator.length) {
            if (operator[i] === curropr) {
                const result = calculate(operands[i], operands[i + 1], operator[i])
                operands.splice(i, 2, result);
                operator.splice(i, 1);
            }
            else {
                i++;
            }
        }
    })
}

(function animate() {
    let v = 10;

    console.log(v);
    v++;
})();

