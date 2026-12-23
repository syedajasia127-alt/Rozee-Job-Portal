
const express = require("express");
const router = express.Router();

const {
    getJobs,
    addJob,
    getJobById
} = require("../controllers/jobController");

router.get("/", getJobs);

router.post("/", addJob);

router.get("/:id", getJobById);

module.exports = router;
