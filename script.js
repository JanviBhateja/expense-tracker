let expenses = [];

// Load expenses from localStorage on page load
window.onload = function() {
    let storedExpenses = localStorage.getItem("expenses");
    if (storedExpenses) {
        expenses = JSON.parse(storedExpenses);
        displayExpenses();
        calculateTotal();
    }
};

function addExpense(amount, category, date) {
    let expense = {
        amount: amount,
        category: category,
        date: date
    };
    expenses.push(expense);

    // Save to localStorage
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function displayExpenses() {
    let list = document.getElementById("expenseList");
    list.innerHTML = ""; // clear old list

    for (let i = 0; i < expenses.length; i++) {
        let item = document.createElement("li");
        item.textContent =
            "₹" + expenses[i].amount +
            " - " + expenses[i].category +
            " (" + expenses[i].date + ")";
        list.appendChild(item);
    }
}

function calculateTotal() {
    let total = 0;
    for (let i = 0; i < expenses.length; i++) {
        total += Number(expenses[i].amount);
    }
    document.getElementById("total").textContent = total;
}

function handleAddExpense() {
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if(amount === "" || category === "" || date === "") {
        alert("Please fill all fields!");
        return;
    }

    addExpense(amount, category, date);
    displayExpenses();
    calculateTotal();

    // Clear input fields after adding
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";
}
