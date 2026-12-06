function convert() {

    let value = parseFloat(document.getElementById("value").value);

    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;

    if (isNaN(value)) {
        document.getElementById("result").innerHTML =
            "Please enter a valid number.";
        return;
    }

    let meters;

    if (from === "km") {
        meters = value * 1000;
    } else if (from === "m") {
        meters = value;
    } else {
        meters = value / 100;
    }

    let result;

    if (to === "km") {
        result = meters / 1000;
    } else if (to === "m") {
        result = meters;
    } else {
        result = meters * 100;
    }

    document.getElementById("result").innerHTML =
        "Converted Value: " + result;
}