
const Job = require("../models/job");

// Get all jobs
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Add a new job
const addJob = async (req, res) => {
    try {
        const {
            title,
            company,
            location,
            category,
            salary,
            description,
            jobType
        } = req.body;

        const job = await Job.create({
            title,
            company,
            location,
            category,
            salary,
            description,
            jobType
        });

        res.status(201).json({
            success: true,
            message: "Job added successfully!",
            job
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get one job by ID
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        res.status(200).json({
            success: true,
            job
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid job ID"
        });
    }
};

module.exports = {
    getJobs,
    addJob,
    getJobById
};

