import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function BalanceChart({ transactions }) {
  // group transactions by date and calculate daily balance
  const dailyData = {};

  transactions.forEach((t) => {
    if (!dailyData[t.date]) {
      dailyData[t.date] = { income: 0, expense: 0 };
    }

    if (t.type === "income") {
      dailyData[t.date].income += t.amount;
    } else {
      dailyData[t.date].expense += t.amount;
    }
  });

  // convert to sorted array and calculate cumulative balance
  const dates = Object.keys(dailyData).sort();
  let cumulativeBalance = 0;

  const balances = dates.map((date) => {
    const dayBalance = dailyData[date].income - dailyData[date].expense;
    cumulativeBalance += dayBalance;
    return cumulativeBalance;
  });

  const data = {
    labels: dates,
    datasets: [
      {
        label: "Balance Over Time",
        data: balances,
        borderColor: "#D66E2A",
        backgroundColor: "rgba(214, 110, 42, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#D66E2A",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#D66E2A",
          font: { size: 14, weight: 'bold' }
        }
      },
      title: {
        display: true,
        text: "Balance Over Time",
        color: "#D66E2A",
        font: { size: 16, weight: 'bold' }
      }
    },
    scales: {
      x: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "rgba(214, 110, 42, 0.07)"
        }
      },
      y: {
        ticks: {
          color: "#ffffff"
        },
        grid: {
          color: "rgba(214, 110, 42, 0.07)"
        }
      }
    }
  };

  return (
    <div className="balance-chart-container">
      <Line data={data} options={options} />
    </div>
  );
}

export default BalanceChart;
