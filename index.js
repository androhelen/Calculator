let display = document.getElementById("display");

function appendToDissplay(value) {
    display.value += value;
}

function clearDissplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function square() {
    if (display.value !== "") {
        display.value = display.value * display.value;
    }
}

function cube() {
    if (display.value !== "") {
        display.value = display.value * display.value * display.value;
    }
}
