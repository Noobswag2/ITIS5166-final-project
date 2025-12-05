exports.getChart2Data = (req, res) => {
    const data = {
      title: "AI Adoption Rates Across Industries (%)",
      labels: ["Healthcare", "Finance", "Retail", "Education", "Technology"],
      values: [65, 72, 54, 47, 90], // Realistic adoption percentages
      source: "Based on industry AI adoption surveys."
    };
  
    res.json(data);
  };