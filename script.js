let total = 0;

// Page load hote hi LocalStorage se data load karein
window.onload = () => {
    loadExpenses();
};

function addExpense() {
    const nameInput = document.getElementById("expenseName");
    const amountInput = document.getElementById("expenseAmount");

    const name = nameInput.value.trim();
    const amount = parseFloat(amountInput.value);

    // Validation logic
    if (name === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid expense name and amount!");
        return;
    }

    // Naya List Item (li) banana
    const li = document.createElement("li");
    li.innerHTML = `${name} - ₹<span>${amount}</span>`;

    // Delete Button banana
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.style.marginLeft = "10px";

    deleteBtn.onclick = () => {
        // Total kam karna jab delete ho
        total -= amount;
        document.getElementById("totalAmount").textContent = total;
        li.remove();
        saveExpenses(); // Delete ke baad storage update karein
    };

    li.appendChild(deleteBtn);
    document.getElementById("expenseList").appendChild(li);

    // Total Update karna
    total += amount;
    document.getElementById("totalAmount").textContent = total;

    // Inputs Reset karna
    nameInput.value = "";
    amountInput.value = "";

    // Data Save karna
    saveExpenses();
}

// LocalStorage mein data save karne ka function
function saveExpenses() {
    const expenses = [];
    document.querySelectorAll("#expenseList li").forEach(li => {
        const text = li.childNodes.textContent.split(" - ");
        const amt = parseFloat(li.querySelector("span").textContent);
        expenses.push({ name: text, amount: amt });
    });

    const data = {
        total: total,
        expenses: expenses
    };
    localStorage.setItem("expensesData", JSON.stringify(data));
}

// LocalStorage se data wapas lane ka function
function loadExpenses() {
    const savedData = localStorage.getItem("expensesData");
    if (!savedData) return;

    const data = JSON.parse(savedData);
    total = data.total || 0;
    document.getElementById("totalAmount").textContent = total;

    data.expenses.forEach(exp => {
        const li = document.createElement("li");
        li.innerHTML = `${exp.name} - ₹<span>${exp.amount}</span>`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.style.marginLeft = "10px";

        deleteBtn.onclick = () => {
            total -= exp.amount;
            document.getElementById("totalAmount").textContent = total;
            li.remove();
            saveExpenses();
        };

        li.appendChild(deleteBtn);
        document.getElementById("expenseList").appendChild(li);
    });
}
