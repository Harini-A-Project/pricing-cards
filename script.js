
// Get Monthly and Yearly buttons
const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

// Get all prices and billing labels
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to change billing period
function setPeriod(period) {

    // Update prices
    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    // Update billing labels
    units.forEach(function(unit) {
        unit.textContent = period === "monthly"
            ? "per month"
            : "per year";
    });

    // Update button appearance
    monthlyBtn.classList.toggle("active", period === "monthly");
    yearlyBtn.classList.toggle("active", period === "yearly");

    // Update accessibility attributes
    monthlyBtn.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyBtn.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );
}

// Monthly button click
monthlyBtn.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button click
yearlyBtn.addEventListener("click", function() {
    setPeriod("yearly");
});

// Default billing period
setPeriod("monthly");
