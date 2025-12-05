const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getChart1Data } = require("../controllers/chart1Controller");

// Protected GET request
router.get("/", auth, getChart1Data);

module.exports = router;
