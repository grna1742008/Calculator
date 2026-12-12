const result = document.getElementById("result");
const previous = document.getElementById("previous");

let expression = "";

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            expression = "";
            result.value = "0";
            previous.textContent = "";
            return;
        }

        if (action === "delete") {
            expression = expression.slice(0, -1);
            result.value = expression || "0";
            return;
        }

        if (action === "percent") {
            try {
                if (expression && /^[0-9+\-*/.() ]+$/.test(expression)) {
                    const number = Function(
                        '"use strict"; return (' + expression + ')'
                    )();

                    expression = String(number / 100);
                    result.value = expression;
                }
            } catch {
                result.value = "Error";
                expression = "";
            }
            return;
        }

        if (action === "calculate") {
            try {
                if (!expression || !/^[0-9+\-*/.() ]+$/.test(expression)) {
                    return;
                }

                const answer = Function(
                    '"use strict"; return (' + expression + ')'
                )();

                if (!Number.isFinite(answer)) {
                    throw new Error("Invalid calculation");
                }

                previous.textContent = expression + " =";
                expression = String(Number(answer.toPrecision(12)));
                result.value = expression;

            } catch {
                result.value = "Error";
                expression = "";
            }
            return;
        }

        if (value !== undefined) {
            expression += value;
            result.value = expression;
        }
    });
});