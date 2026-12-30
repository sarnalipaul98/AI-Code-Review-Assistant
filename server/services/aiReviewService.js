
async function generateAIReview(code, language, analysisResults = []) {
    if (!code || !code.trim()) {
        throw new Error("Code cannot be empty.");
    }

    if (code.length > 15000) {
        throw new Error("Code is too long.");
    }

    const issues = [];
    const lines = code.split("\n");

    lines.forEach((line, index) => {
        const trimmed = line.trim();

        if (trimmed.includes("console.log")) {
            issues.push({
                title: "Debug statement found",
                severity: "Info",
                line: index + 1,
                explanation: "Debug output is present in the code.",
                suggestion: "Remove unnecessary debug statements before production."
            });
        }

        if (
            trimmed.includes("eval(") ||
            trimmed.includes("exec(")
        ) {
            issues.push({
                title: "Potentially unsafe execution",
                severity: "Warning",
                line: index + 1,
                explanation: "Dynamic code execution can introduce security risks.",
                suggestion: "Avoid dynamic execution or validate inputs carefully."
            });
        }

        if (
            trimmed.includes("password") &&
            (trimmed.includes("=") || trimmed.includes(":")) &&
            (trimmed.includes('"') || trimmed.includes("'"))
        ) {
            issues.push({
                title: "Possible hardcoded password",
                severity: "Error",
                line: index + 1,
                explanation: "A password-like value may be hardcoded.",
                suggestion: "Use secure environment variables instead."
            });
        }
    });
// Add static analyzer findings to the AI review
analysisResults.forEach(result => {
    issues.push({
        title: result.rule || result.tool || "Static analysis issue",
        severity: result.severity || "Warning",
        line: result.line || 0,
        explanation: result.message || "Static analyzer detected a code issue.",
        suggestion: "Review and correct this issue."
    });
});
    const errorCount = issues.filter(
        
        issue => issue.severity === "Error"
    ).length;

    const warningCount = issues.filter(
        issue => issue.severity === "Warning"
    ).length;

    let overallQuality = "Good";

    if (errorCount > 0) {
        overallQuality = "Poor";
    } else if (warningCount > 0) {
        overallQuality = "Average";
    }

    const summary = `Review completed for ${language} code. Found ${issues.length} potential issues.`;

    const improvedCode = code;

    const bestPractices = [
        "Use secure environment variables for passwords.",
        "Remove unnecessary debugging statements.",
        "Follow clean coding practices."
    ];

    const performanceRecommendations = [
        "Avoid unnecessary loops and repeated calculations.",
        "Use efficient data structures for better performance.",
        "Remove unnecessary console output before production."
    ];

    const codeExplanation =
        "This code is written in " + language +
        ". It contains variables and statements that should be reviewed for security and code quality.";

    const refactoringSuggestions = [
        "Use meaningful variable names.",
        "Move repeated logic into reusable functions.",
        "Keep functions small and easy to maintain."
    ];

    return {
        summary,
        overallQuality,
        issues,
        improvedCode,
        bestPractices,
        performanceRecommendations,
        codeExplanation,
        refactoringSuggestions
    };
}

module.exports = generateAIReview;
