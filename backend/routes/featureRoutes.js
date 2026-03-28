const express = require("express");
const router = express.Router();

const {
    processCandidate,
    startInterview,
    submitInterview
} = require("../controllers/featureController");

router.post("/process", processCandidate);
router.post("/start-interview", startInterview);
router.post("/submit-interview", submitInterview);

module.exports = router;