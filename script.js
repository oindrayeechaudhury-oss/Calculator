const display = document.getElementById("display");
display.placeholder = "Start Calculating...";
function appendValue(value) {

    const operators = ["+", "-", "*", "/", "."];

    const lastChar = display.value.slice(-1);

    if (operators.includes(lastChar) && operators.includes(value)) {
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}
function percentage() {
    if(display.value !== ""){
        display.value = parseFloat(display.value) / 100;
    }
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
document.addEventListener("keydown", function(event){

    const key = event.key;

    if(!isNaN(key) || "+-*/.".includes(key)){
        appendValue(key);
    }

    else if(key === "Enter"){
        event.preventDefault();
        calculate();
    }

    else if(key === "Backspace"){
        deleteLast();
    }

    else if(key === "Escape"){
        clearDisplay();
    }

});