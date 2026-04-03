function Insights({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  let maxCategory = "N/A";
  let maxValue = 0;

  for (let cat in categoryMap) {
    if (categoryMap[cat] > maxValue) {
      maxValue = categoryMap[cat];
      maxCategory = cat;
    }
  }

  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
  const percentageOfTotal = ((maxValue / totalExpenses) * 100).toFixed(1);

  return (
    <div className="insights-container">
      <h2>Insights & Analysis</h2>
      <div className="insights-grid">
        <div className="insight-card">
          <h3>💡 Top Spending</h3>
          <p className="insight-category">{maxCategory}</p>
          <p className="insight-amount">₹ {maxValue}</p>
          <p className="insight-percent">{percentageOfTotal}% of total expenses</p>
        </div>
        <div className="insight-card">
          <h3>📊 Total Expenses</h3>
          <p className="insight-amount">₹ {totalExpenses}</p>
          <p className="insight-desc">All expenses combined</p>
        </div>
        <div className="insight-card">
          <h3>📈 Categories</h3>
          <p className="insight-amount">{Object.keys(categoryMap).length}</p>
          <p className="insight-desc">Different spending categories</p>
        </div>
      </div>
    </div>
  );
}

export default Insights;
