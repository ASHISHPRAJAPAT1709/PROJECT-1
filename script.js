let calcDisplay = document.getElementById("calculation");
let resultDisplay = document.getElementById("result");
let expression = "";

document.querySelectorAll(".buttons button").forEach(btn => {
    btn.addEventListener("click", () => {
        let val = btn.textContent;

        if (val === "AC") {
            expression = "";
            calcDisplay.textContent = "";
            resultDisplay.textContent = "0";
        }
        else if (val === "=") {
            try {
                let exp = expression
                    .replace(/÷/g, "/")
                    .replace(/×/g, "*")
                    .replace(/π/g, Math.PI)
                    .replace(/e/g, Math.E)
                    .replace(/√/g, "Math.sqrt")
                    .replace(/x²/g, "**2")
                    .replace(/xʸ/g, "**")
                    .replace(/log/g, "Math.log10")
                    .replace(/ln/g, "Math.log")
                    .replace(/sin/g, "Math.sin")
                    .replace(/cos/g, "Math.cos")
                    .replace(/tan/g, "Math.tan")
                    .replace(/EXP/g, "Math.exp");

                resultDisplay.textContent = eval(exp);
            } catch {
                resultDisplay.textContent = "Error";
            }
        }
        else if (val === "±") {
            if (resultDisplay.textContent.startsWith("-")) {
                resultDisplay.textContent = resultDisplay.textContent.substring(1);
            } else {
                resultDisplay.textContent = "-" + resultDisplay.textContent;
            }
            expression = resultDisplay.textContent;
        }
        else {
            expression += val;
            calcDisplay.textContent = expression;
        }
    });
});
