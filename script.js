function convertTemperature() {
  const temp = parseFloat(document.getElementById("temperature").value);
  const unit = document.getElementById("unit").value;
  const resultField = document.getElementById("result");

  if (isNaN(temp)) {
    resultField.value = "Invalid input!";
    return;
  }

  let result;
  if (unit === "fahrenheit") {
    result = ((temp - 32) * 5) / 9;
    resultField.value = `${result.toFixed(4)} °C`;
  } else if (unit === "celsius") {
    result = (temp * 9) / 5 + 32;
    resultField.value = `${result.toFixed(4)} °F`;
  }
}
document.getElementById("convertButton").addEventListener("click", convertTemperature);