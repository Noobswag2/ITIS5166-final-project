const jwt = require("jsonwebtoken");

// Hardcoded login (Krunal / Krunal)
exports.login = (req, res) => {
  const { username, password } = req.body;

  // Hardcoded credentials
  if (username !== "Krunal" || password !== "Krunal") {
    return res.status(401).json({ msg: "Invalid credentials" });
  }

  const payload = {
    user: {
      name: "Krunal",
    },
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "2h" });

  res.json({ token });
};
