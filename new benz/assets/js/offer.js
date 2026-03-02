const priceInput = document.getElementById("price");
const downInput = document.getElementById("downPayment");
const termSelect = document.getElementById("term");
const monthlyAmount = document.getElementById("monthlyAmount");

function calculateMonthly() {
    const price = Number(priceInput.value);
    const down = Number(downInput.value);
    const term = Number(termSelect.value);

    if (price && term) {
        const loanAmount = price - down;
        const monthly = loanAmount / term;
        monthlyAmount.textContent = "$" + monthly.toFixed(2);
    } else {
        monthlyAmount.textContent = "$0";
    }
}

priceInput.addEventListener("input", calculateMonthly);
downInput.addEventListener("input", calculateMonthly);
termSelect.addEventListener("change", calculateMonthly);