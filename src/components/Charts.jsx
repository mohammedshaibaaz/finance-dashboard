import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function Charts({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const vibrantColors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#FFA07A',
    '#98D8C8',
    '#F7DC6F',
    '#BB8FCE',
    '#85C1E2',
    '#F8B739',
    '#52C77E'
  ];

  const data = {
    labels: Object.keys(categoryMap),
    datasets: [
      {
        data: Object.values(categoryMap),
        backgroundColor: vibrantColors.slice(0, Object.keys(categoryMap).length),
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  return (
    <div className="charts-container">
      <h2>Spending Breakdown 📊</h2>
      <div className="chart-wrapper">
        <Pie data={data} options={{
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#D66E2A',
                font: { size: 12, weight: 'bold' },
                padding: 15
              }
            }
          }
        }} />
      </div>
    </div>
  );
}

export default Charts;
