const display = document.querySelector(".display");
    const buttons = document.querySelectorAll("button");

    let currentInput = "";

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.textContent;

            if (value === "C") {
                currentInput = "";
                display.value = "";
            } 
            else if (value === "=") {
                try {
                    // × ÷ を * / に変換
                    const result = eval(
                        currentInput.replace(/×/g, "*").replace(/÷/g, "/")
                    );
                    display.value = result;
                    currentInput = result.toString();
                } catch {
                    display.value = "Error";
                }
            } 
            else {
                currentInput += value;
                display.value = currentInput;
            }
        });
    });