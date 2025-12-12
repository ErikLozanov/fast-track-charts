import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());


const overviewData = {
  sectionTitle: "Strategy in Action",
  score: 54,
  status: "Critical",
  benchmark: "15% below benchmark",
  history: [40, 45, 48, 52, 54] 
};

const insightsData = {
  headline: "Retention metrics signal early churn risks in Q3",
  insightBlocks: [
    { title: "User Drop-off", value: "-12%", type: "negative" },
    { title: "Activation Rate", value: "+4%", type: "positive" },
    { title: "Session Time", value: "2m 30s", type: "neutral" }
  ],
  chartData: [
    { month: "Jan", value: 80 },
    { month: "Feb", value: 75 },
    { month: "Mar", value: 60 },
    { month: "Apr", value: 55 },
    { month: "May", value: 48 },
    { month: "Jun", value: 45 }
  ]
};


app.get('/overview', (req, res) => {
  setTimeout(() => res.json(overviewData), 800);
});

app.get('/insights', (req, res) => {
  setTimeout(() => res.json(insightsData), 800);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});