
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        company: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            required: true
        },

        category: {
            type: String,
            required: true
        },

        salary: {
            type: String,
            default: "Not Specified"
        },

        description: {
            type: String,
            required: true
        },

        jobType: {
            type: String,
            default: "Full Time"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Job", jobSchema);
