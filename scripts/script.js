const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");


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

    console.log(transactions);

    // Save to localStorage

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionList();
    // updateSummary();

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
            ${transaction.amount}
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
        </span>
    `

    return li
}

// const removeTransaction = () => {
    
// }

transactionFormEl.addEventListener("submit", addTransaction)