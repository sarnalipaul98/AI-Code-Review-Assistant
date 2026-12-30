
const express = require("express");
const router = express.Router();

const CodeReview = require("../models/CodeReview");
const protect = require("../middleware/authMiddleware");
const analyzeCode = require("../services/staticAnalyzer");
const generateAIReview = require("../services/aiReviewService");

// Submit code for review
router.post("/submit", protect, async (req, res) => {
    try {
        const { code, language } = req.body;

        if (!code || !language) {
            return res.status(400).json({
                message: "Code and programming language are required"
            });
        }

        const review = await CodeReview.create({
            user: req.user.id,
            code,
            language,
            status: "Pending"
        });

        res.status(201).json({
            message: "Code submitted successfully!",
            review
        });
    } catch (error) {
        res.status(500).json({
            message: "Code submission failed",
            error: error.message
        });
    }
});

// Run static code analysis
router.post("/analyze", protect, async (req, res) => {
    try {
        const { reviewId } = req.body;

        const review = await CodeReview.findOne({
            _id: reviewId,
            user: req.user.id
        });

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        const results = await analyzeCode(
            review.code,
            review.language
        );

        review.analysisResults = results;
        review.issuesFound = results.length;
        review.reviewResult = "Static analysis completed";
        review.status = "Completed";

        await review.save();

        res.status(200).json({
            message: "Static analysis completed successfully!",
            issuesFound: results.length,
            results
        });

    } catch (error) {
        res.status(500).json({
            message: "Static analysis failed",
            error: error.message
        });
    }
});


// Generate AI-powered code review
router.post("/ai-review", protect, async (req, res) => {
    try {
        const { reviewId } = req.body;

        if (!reviewId) {
            return res.status(400).json({
                message: "Review ID is required."
            });
        }

        const review = await CodeReview.findOne({
            _id: reviewId,
            user: req.user.id
        });

        if (!review) {
            return res.status(404).json({
                message: "Review not found."
            });
        }

        const analysisResults = await analyzeCode(
    review.code,
    review.language
);
console.log(
    "STATIC ANALYZER RESULTS:",
    JSON.stringify(analysisResults, null, 2)
);

const aiResult = await generateAIReview(
    review.code,
    review.language,
    analysisResults
);

review.analysisResults = analysisResults;
review.issuesFound = analysisResults.length;

        review.aiReview = aiResult;
        await review.save();

        return res.status(200).json({
            message: "AI code review completed successfully!",
            aiReview: aiResult
        });

    } catch (error) {
        console.error("AI Review Error:", error.message);

        if (error.status === 429) {
            return res.status(429).json({
                message: "OpenAI usage limit reached. Check your API billing and usage."
            });
        }

        return res.status(500).json({
            message: "AI code review failed. Please try again."
        });
    }
});

// Get all reviews belonging to the logged-in user
router.get("/history", protect, async (req, res) => {
    try {
        const reviews = await CodeReview.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Review history fetched successfully",
            reviews
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch review history",
            error: error.message
        });
    }
});
// Get individual review details
router.get("/:id", protect, async (req, res) => {
    try {
        const review = await CodeReview.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json({
            message: "Review details fetched successfully",
            review
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch review details",
            error: error.message
        });
    }
});
// Delete individual review
router.delete("/:id", protect, async (req, res) => {
    try {
        const review = await CodeReview.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json({
            message: "Review deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete review",
            error: error.message
        });
    }
});
module.exports = router;
