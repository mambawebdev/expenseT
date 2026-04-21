const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
console.log(incomeAmountEl)


/* Storing previous transaction in localstorage */
// JSON Parse will allow us to get structured data instead of a string
let transactions = JSON.parse(localStorage.getItem("transactions")) || []; 

const addTransaction = (ev) => {
    ev.preventDefault();
    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value);

    // console.log(typeof amount)
    // console.log(typeof amount)

    transactions.push({
        id: Date.now(),
        description,
        amount
    })
    

    // Save to localStorage

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();

    transactionFormEl.reset()
}

const updateTransactionList = () => {

    transactionListEl.innerHTML = "";

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach((transaction) => {
        // Create a transaction
        const transactionEl = createTransactionElement(transaction);
        transactionListEl.appendChild(transactionEl);
    })  

}

const createTransactionElement = (transaction) => {
    const li = document.createElement("li");
    li.classList.add("transaction");
    li.classList.add(transaction.amount > 0 ? "income" : "expense");

    // <!-- TODO: Update the amount formatting --!>
    
    li.innerHTML = `
        <span>${transaction.description}</span>
        <span>
            ${formatCurrency(transaction.amount)}
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">X</button>
        </span>
    `

    return li
}

const removeTransaction = (id) => {
    // filter out of one we wanted to delete
    transactions = transactions.filter(transaction => transaction.id !== id);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();
}

const updateSummary = () => {

    // 100, -50, 200, -200
    const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0)

    const income = transactions.filter(transaction => transaction.amount > 0).reduce((acc, transaction) => acc + transaction.amount, 0);
    const expenses = transactions.filter(transaction => transaction.amount < 0).reduce((acc, transaction) => acc + transaction.amount, 0);
    
    // <!-- TODO: --!>
    
    balanceEl.textContent = formatCurrency(balance);
    incomeAmountEl.textContent = formatCurrency(income);
    expenseAmountEl.textContent = formatCurrency(expenses);

}

const formatCurrency = (number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(number);
}

// Initial render

updateSummary()
updateTransactionList();

transactionFormEl.addEventListener("submit", addTransaction)