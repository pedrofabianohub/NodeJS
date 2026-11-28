const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");

bookController(router);

module.exports = router;
