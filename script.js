console.log("Javascript is working!");
let balance = 0;
let income = 0;
let expense = 0;

const form = document.querySelector("form");
const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income-total");
const expenseDisplay = document.getElementById("expense-total");
const transactionList = document.getElementById("transaction-list");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const amount= Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const selectedType = document.querySelector('input[name="type"]:checked');

     if (!selectedType) {
        alert("Please select Income or Expense.");
        return;
        }

        const type = selectedType.value;
    
    
    const date = document.getElementById("date").value;

    
if (type === "income") {
    income += amount;
    balance += amount;
}else {
    expense += amount;
    balance -= amount;
}
    balanceDisplay.textContent = "₹" + balance.toFixed(2);
    incomeDisplay.textContent = "₹" + income.toFixed(2);
    expenseDisplay.textContent = "₹" + expense.toFixed(2);

const newRow = document.createElement("tr");
newRow.innerHTML = `
    <td>${date}</td>
    <td>${category}</td>
    <td>${type}</td>
    <td>₹${amount.toFixed(2)}</td>
`;
transactionList.appendChild(newRow);

form.reset();

});