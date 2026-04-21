# Expense Tracker

A simple, lightweight expense tracking application that helps you monitor your income and expenses. Built with vanilla JavaScript and localStorage for persistent data storage.

## Features

- **Track Income & Expenses**: Add transactions with descriptions and amounts
- **Real-time Balance Calculation**: Automatically calculates your current balance, total income, and total expenses
- **Persistent Storage**: All transactions are saved in browser localStorage
- **Clean UI**: Visual distinction between income (positive) and expense (negative) transactions
- **Delete Transactions**: Remove individual transactions with a single click
- **Currency Formatting**: Displays all amounts in USD currency format

## How It Works

### Adding Transactions

1. Enter a description for your transaction
2. Enter the amount:
   - Positive numbers for income (e.g., `1000` for salary)
   - Negative numbers for expenses (e.g., `-50` for groceries)
3. Click submit to add the transaction

### Viewing Summary

The app displays three key metrics:
- **Balance**: Your current total (income - expenses)
- **Income**: Sum of all positive transactions
- **Expenses**: Sum of all negative transactions

### Managing Transactions

- Transactions are displayed in reverse chronological order (newest first)
- Click the "X" button next to any transaction to delete it
- All changes are automatically saved to localStorage

## Technical Details

### Data Storage

Transactions are stored in the browser's localStorage as a JSON array. Each transaction object contains:
- `id`: Unique timestamp identifier
- `description`: Transaction description
- `amount`: Transaction amount (positive for income, negative for expenses)

### Key Functions

- `addTransaction()`: Handles form submission and adds new transactions
- `updateTransactionList()`: Renders the transaction list in the UI
- `updateSummary()`: Calculates and displays balance, income, and expenses
- `removeTransaction()`: Deletes a transaction by ID
- `formatCurrency()`: Formats numbers as USD currency

## Browser Compatibility

Works in all modern browsers that support:
- ES6+ JavaScript features
- localStorage API
- Intl.NumberFormat API

## Setup

1. Create an HTML file with the required elements:
   - Form with id `transaction-form`
   - Input fields with ids `description` and `amount`
   - Display elements with ids `balance`, `income-amount`, `expense-amount`
   - List element with id `transaction-list`

2. Link this JavaScript file to your HTML

3. Open in a web browser and start tracking!

## Notes

- Data persists only in the browser where it was entered
- Clearing browser data will delete all transactions
- No backend server required - runs entirely in the browser