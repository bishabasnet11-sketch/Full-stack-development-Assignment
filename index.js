// Get references to HTML elements
const calculateBtn = document.getElementById('calculateBtn');
const unitsInput = document.getElementById('units');
const result = document.getElementById('result');

// Event listener for the Calculate button
calculateBtn.addEventListener('click', function() {
    // Read the number of units entered
    const units = Number(unitsInput.value);

    // Validate input
    if (unitsInput.value === "" || units < 0 || isNaN(units)) {
        result.innerText = "Please enter a valid number of units.";
        result.style.color = "red";
        return;
    }

    // Calculate base amount using tiered pricing
    let baseAmount = 0;
    if (units <= 100) {
        baseAmount = units * 3;
    } else if (units <= 200) {
        baseAmount = 100 * 3 + (units - 100) * 4.5;
    } else {
        baseAmount = 100 * 3 + 100 * 4.5 + (units - 200) * 6;
    }

    // Add 10% tax
    const tax = baseAmount * 0.1;
    const total = baseAmount + tax;

    // Convert to British Pounds (£)
    const baseGBP = baseAmount * 0.0099;
    const taxGBP = tax * 0.0099;
    const totalGBP = total * 0.0099;

    // Display result
    result.innerHTML = `
        Base Amount: £${baseGBP.toFixed(2)} <br>
        Tax (10%): £${taxGBP.toFixed(2)} <br>
        <strong>Total Bill: £${totalGBP.toFixed(2)}</strong>
    `;

    // Optional: highlight high usage
    if (units > 200) {
        result.style.color = "darkred";
    } else {
        result.style.color = "green";
    }
});
