import { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Summary() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:3000/api/chart1", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => setChartData(res.data))
    .catch((err) => console.error(err));
  }, []);

  if (!chartData) return <p>Loading chart...</p>;

  const data = {
    labels: chartData.labels,
    datasets: [
      {
        label: chartData.title,
        data: chartData.values,
        backgroundColor: "#046A38",
      },
    ],
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Chart 1 - Model Growth</h1>

      <Bar data={data} />

      <p style={styles.text}>
        This chart illustrates the rapid growth of generative AI model sizes over recent years.
        Larger models—such as Claude, GPT, and Gemini—have enabled dramatic improvements in context
        understanding, reasoning, and real-world task performance. These trends reflect the
        accelerating development highlighted in the Claude 3.5 Sonnet release.
      </p>

      <p style={styles.source}>Data Source: Backend API</p>
    </div>
  );
}

const styles = {
  container: { padding: "20px", maxWidth: "900px", margin: "auto" },
  heading: { color: "#046A38" },
  text: { marginTop: "20px", fontSize: "18px", lineHeight: "1.6" },
  source: { marginTop: "10px", fontStyle: "italic" }
};
