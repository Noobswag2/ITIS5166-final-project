import { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Reports() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:3000/api/chart2", {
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
        data: chartData.values,
        backgroundColor: [
          "#046A38",
          "#C4B581",
          "#7BAF9E",
          "#1E1E1E",
          "#4c4c4c",
        ],
      },
    ],
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Chart 2 - AI Adoption by Industry</h1>

      <Pie data={data} />

      <p style={styles.text}>
        This chart visualizes how different industries have adopted modern AI systems.
        Technology and finance lead adoption, while healthcare and education are rapidly
        integrating AI as models become more capable—consistent with advancements described
        in the Claude 3.5 Sonnet release.
      </p>

      <p style={styles.source}>Data Source: Backend API</p>
    </div>
  );
}

const styles = {
  container: { padding: "20px", maxWidth: "900px", margin: "auto" },
  heading: { color: "#046A38" },
  text: { marginTop: "20px", fontSize: "18px", lineHeight: "1.6" },
  source: { marginTop: "10px", fontStyle: "italic" },
};
