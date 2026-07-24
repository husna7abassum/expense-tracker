let transactions = JSON.parse(localStorage.getItem('pastel_ledger_data')) || [];

document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    
    // Set default date picker to today
    document.getElementById('date').valueAsDate = new Date();

    const form = document.getElementById('transaction-form');
    form.addEventListener('submit', addTransaction);

    renderApp();
});

function addTransaction(e) {
    e.preventDefault();

    const description = document.getElementById('description').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    if (!description || isNaN(amount) || amount <= 0) return;

    const newTransaction = {
        id: Date.now().toString(),
        description,
        amount,
        type,
        category,
        date
    };

    transactions.push(newTransaction);
    saveAndRender();

    // Reset Form
    e.target.reset();
    document.getElementById('date').valueAsDate = new Date();
}

function deleteTransaction(id) {
    transactions = transactions.filter(item => item.id !== id);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('pastel_ledger_data', JSON.stringify(transactions));
    renderApp();
}

function renderApp() {
    renderSummary();
    renderHistory();
    updateCharts(transactions);
}

function renderSummary() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expense;

    document.getElementById('total-balance').textContent = `₹${balance.toFixed(2)}`;
    document.getElementById('total-income').textContent = `₹${income.toFixed(2)}`;
    document.getElementById('total-expense').textContent = `₹${expense.toFixed(2)}`;
}

function renderHistory() {
    const listElement = document.getElementById('transaction-list');
    listElement.innerHTML = '';

    if (transactions.length === 0) {
        listElement.innerHTML = '<li style="text-align:center; color:#999; padding:1rem;">No transactions recorded yet.</li>';
        return;
    }

    [...transactions].reverse().forEach(item => {
        const li = document.createElement('li');
        li.className = `transaction-item ${item.type}`;
        
        const sign = item.type === 'income' ? '+' : '-';

        li.innerHTML = `
            <div class="item-details">
                <strong>${escapeHTML(item.description)}</strong>
                <span>${item.category} • ${item.date}</span>
            </div>
            <div class="item-right">
                <span class="amount">${sign}₹${item.amount.toFixed(2)}</span>
                <button class="btn-delete" onclick="deleteTransaction('${item.id}')" title="Delete">✕</button>
            </div>
        `;

        listElement.appendChild(li);
    });
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}