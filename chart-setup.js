let categoryChartInstance = null;
let summaryChartInstance = null;

const pastelPalette = {
    blue: '#AEC6CF',
    pink: '#FFB7B2',
    lavender: '#B39DDB',
    sky: '#81D4FA',
    green: '#A5D6A7',
    yellow: '#FFF59D'
};

function initCharts() {
    const ctxCategory = document.getElementById('expenseCategoryChart').getContext('2d');
    const ctxSummary = document.getElementById('incomeExpenseChart').getContext('2d');

    categoryChartInstance = new Chart(ctxCategory, {
        type: 'pie',
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: [
                    pastelPalette.lavender,
                    pastelPalette.sky,
                    pastelPalette.green,
                    pastelPalette.yellow,
                    pastelPalette.pink,
                    pastelPalette.blue
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });

    summaryChartInstance = new Chart(ctxSummary, {
        type: 'doughnut',
        data: {
            labels: ['Income', 'Expense'],
            datasets: [{
                data: [0, 0],
                backgroundColor: [pastelPalette.blue, pastelPalette.pink]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

function updateCharts(transactions) {
    if (!categoryChartInstance || !summaryChartInstance) return;

    // 1. Expense by Category Breakdown
    const categoryTotals = {};
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(t => {
        if (t.type === 'expense') {
            categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
            totalExpense += t.amount;
        } else {
            totalIncome += t.amount;
        }
    });

    categoryChartInstance.data.labels = Object.keys(categoryTotals);
    categoryChartInstance.data.datasets[0].data = Object.values(categoryTotals);
    categoryChartInstance.update();

    // 2. Income vs Expense
    summaryChartInstance.data.datasets[0].data = [totalIncome, totalExpense];
    summaryChartInstance.update();
}