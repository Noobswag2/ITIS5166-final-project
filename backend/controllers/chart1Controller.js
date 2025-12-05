exports.getChart1Data = (req, res) => {
    const data = {
      title: "Growth of Generative AI Model Sizes (Billion Parameters)",
      labels: ["2020", "2021", "2022", "2023", "2024"],
      values: [6, 175, 540, 1000, 2000], // Example realistic numbers
      source: "Based on recent trends in large language models."
    };
  
    res.json(data);
  };