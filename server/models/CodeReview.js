
const mongoose = require("mongoose");

const codeReviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        code: {
            type: String,
            required: true
        },

        language: {
            type: String,
            required: true
        },

        reviewResult: {
            type: String,
            default: ""
        },

        // Store ESLint and Pylint findings
        analysisResults: {
            type: Array,
            default: []
        },
        aiReview: {
    type: Object,
    default: null
},

        issuesFound: {
            type: Number,
            default: 0
        },

        status: {
            type: String,
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("CodeReview", codeReviewSchema);
