const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getChart2Data } = require("../controllers/chart2Controller");

router.get("/", auth, getChart2Data);

module.exports = router;
