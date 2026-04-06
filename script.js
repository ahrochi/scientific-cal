let display = document.getElementById("display");

// Add normal value
function appendValue(value) {
    display.value += value;
}

// Add functions like Math.sin(
function appendFunction(func) {
    display.value += func;
}

// Clear screen
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}