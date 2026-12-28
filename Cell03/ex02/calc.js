const form = document.getElementById("calc");

function show(message) {
    console.log(message);
    alert(message);
}

function isPositiveInteger(value) {
    return /^[0-9]+$/.test(value);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const left = document.getElementById("left").value;
    const right = document.getElementById("right").value;
    const operator = document.getElementById("operator").value;

    if (!isPositiveInteger(left) || !isPositiveInteger(right)) {
        show("Error :(");
        return;
    }

    const a = Number(left);
    const b = Number(right);

    if ((operator === "/" || operator === "%") && b === 0) {
        show("It's over 9000!");
        return;
    }

    let result;
    if (operator === "+") {
        result = a + b;
    } else if (operator === "-") {
        result = a - b;
    } else if (operator === "*") {
        result = a * b;
    } else if (operator === "/") {
        result = a / b;
    } else {
        result = a % b;
    }
    show(result);
});

setInterval(function () {
    alert("Please, use me...");
}, 30000);
