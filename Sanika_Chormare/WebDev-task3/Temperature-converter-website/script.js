function convertTemperature() {

    let temp = parseFloat(document.getElementById("temperature").value);
    let unit = document.getElementById("unit").value;

    let celsius, fahrenheit, kelvin;

    document.getElementById("error").innerHTML = "";

    if (isNaN(temp)) {
        document.getElementById("error").innerHTML = "⚠ Please enter a valid temperature.";
        return;
    }

    // Absolute Zero Validation
    if (
        (unit === "celsius" && temp < -273.15) ||
        (unit === "fahrenheit" && temp < -459.67) ||
        (unit === "kelvin" && temp < 0)
    ) {
        document.getElementById("error").innerHTML =
            "⚠ Temperature cannot be below Absolute Zero!";
        return;
    }

    if (unit === "celsius") {

        celsius = temp;
        fahrenheit = (temp * 9 / 5) + 32;
        kelvin = temp + 273.15;

    }

    else if (unit === "fahrenheit") {

        fahrenheit = temp;
        celsius = (temp - 32) * 5 / 9;
        kelvin = celsius + 273.15;

    }

    else {

        kelvin = temp;
        celsius = temp - 273.15;
        fahrenheit = (celsius * 9 / 5) + 32;

    }

    document.getElementById("celsius").innerHTML =
        celsius.toFixed(2) + " °C";

    document.getElementById("fahrenheit").innerHTML =
        fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvin").innerHTML =
        kelvin.toFixed(2) + " K";

}

function resetForm() {

    document.getElementById("temperature").value = "";

    document.getElementById("unit").selectedIndex = 0;

    document.getElementById("error").innerHTML = "";

    document.getElementById("celsius").innerHTML = "-- °C";

    document.getElementById("fahrenheit").innerHTML = "-- °F";

    document.getElementById("kelvin").innerHTML = "-- K";

}