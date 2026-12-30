
const { ESLint } = require("eslint");
const { spawn } = require("child_process");
const fs = require("fs/promises");
const os = require("os");
const path = require("path");

// Run JavaScript analysis using ESLint
async function analyzeJavaScript(code) {
    const eslint = new ESLint({
        cwd: __dirname + "/.."
    });

    const results = await eslint.lintText(code, {
        filePath: "submitted.js"
    });

    return results.flatMap(result =>
        result.messages.map(message => ({
            tool: "ESLint",
            rule: message.ruleId || "syntax-error",
            message: message.message,
            line: message.line || 0,
            column: message.column || 0,
            severity: message.severity === 2 ? "Error" : "Warning"
        }))
    );
}

// Run Python analysis using Pylint
async function analyzePython(code) {
    const tempDir = await fs.mkdtemp(
        path.join(os.tmpdir(), "code-review-")
    );

    const filePath = path.join(tempDir, "submitted.py");

    try {
        await fs.writeFile(filePath, code, "utf8");

        const command = process.platform === "win32" ? "py" : "python3";

        const output = await new Promise((resolve, reject) => {
            const process = spawn(command, [
                "-m",
                "pylint",
                "--output-format=json",
                "--reports=n",
                "--score=n",
                filePath
            ]);

            let stdout = "";
            let stderr = "";

            process.stdout.on("data", data => {
                stdout += data.toString();
            });

            process.stderr.on("data", data => {
                stderr += data.toString();
            });

            process.on("error", reject);

            process.on("close", () => {
                resolve({ stdout, stderr });
            });
        });

        const messages = JSON.parse(output.stdout || "[]");

        return messages.map(message => ({
            tool: "Pylint",
            rule: message.symbol,
            message: message.message,
            line: message.line || 0,
            column: message.column || 0,
            severity: message.type === "error" || message.type === "fatal"
                ? "Error"
                : "Warning"
        }));

    } finally {
        await fs.rm(tempDir, { recursive: true, force: true });
    }
}
// Run basic C code analysis
async function analyzeC(code) {
    const issues = [];
    const lines = code.split("\n");

    lines.forEach((line, index) => {
        const trimmed = line.trim();

        if (trimmed.includes("gets(")) {
            issues.push({
                tool: "C Analyzer",
                rule: "unsafe-function",
                message: "Avoid gets(). Use fgets() instead.",
                line: index + 1,
                column: 1,
                severity: "Error"
            });
        }

        if (
            /^(int|float|double|char)\s+\w+\s*\([^;]*\)\s*$/.test(trimmed) &&
            !trimmed.endsWith(";") &&
            !trimmed.endsWith("{")
        ) {
            issues.push({
                tool: "C Analyzer",
                rule: "possible-missing-brace",
                message: "Check whether this function declaration needs an opening brace.",
                line: index + 1,
                column: 1,
                severity: "Warning"
            });
        }

        if (
            trimmed &&
            !trimmed.startsWith("//") &&
            !trimmed.startsWith("#") &&
            !trimmed.endsWith(";") &&
            !trimmed.endsWith("{") &&
            !trimmed.endsWith("}") &&
            !trimmed.endsWith(":") &&
            !trimmed.startsWith("/*") &&
            !trimmed.startsWith("*") &&
            !trimmed.endsWith("*/") &&
            !trimmed.includes("if") &&
            !trimmed.includes("for") &&
            !trimmed.includes("while")
        ) {
            if (/^(printf|scanf|return|int|float|double|char)\b/.test(trimmed)) {
                issues.push({
                    tool: "C Analyzer",
                    rule: "possible-missing-semicolon",
                    message: "Possible missing semicolon.",
                    line: index + 1,
                    column: 1,
                    severity: "Warning"
                });
            }
        }
    });

    return issues;
}

// Run Java code compilation analysis
async function analyzeJava(code) {
    const tempDir = await fs.mkdtemp(
        path.join(os.tmpdir(), "java-review-")
    );

    const filePath = path.join(tempDir, "Main.java");

    try {
        await fs.writeFile(filePath, code, "utf8");

        const output = await new Promise((resolve, reject) => {
            const process = spawn("javac", ["Main.java"], {
                cwd: tempDir
            });

            let stderr = "";

            process.stderr.on("data", data => {
                stderr += data.toString();
            });

            process.on("error", reject);

            process.on("close", code => {
                resolve({ exitCode: code, stderr });
            });
        });

        if (output.exitCode === 0) {
            return [];
        }

        return [{
            tool: "Java Compiler",
            rule: "compilation-error",
            message: output.stderr || "Java compilation failed.",
            line: 0,
            column: 0,
            severity: "Error"
        }];

    } finally {
        await fs.rm(tempDir, { recursive: true, force: true });
    }
}

// Run basic C++ code analysis
async function analyzeCpp(code) {
    const issues = [];
    const lines = code.split("\n");

    lines.forEach((line, index) => {
        const trimmed = line.trim();

        if (trimmed.includes("gets(")) {
            issues.push({
                tool: "C++ Analyzer",
                rule: "unsafe-function",
                message: "Avoid gets(). Use safer input methods.",
                line: index + 1,
                column: 1,
                severity: "Error"
            });
        }

        if (
            trimmed &&
            !trimmed.startsWith("//") &&
            !trimmed.startsWith("#") &&
            !trimmed.endsWith(";") &&
            !trimmed.endsWith("{") &&
            !trimmed.endsWith("}") &&
            !trimmed.startsWith("/*") &&
            !trimmed.startsWith("*") &&
            !trimmed.endsWith("*/") &&
            /^(int|float|double|char|cout|cin|return)\b/.test(trimmed)
        ) {
            issues.push({
                tool: "C++ Analyzer",
                rule: "possible-missing-semicolon",
                message: "Possible missing semicolon.",
                line: index + 1,
                column: 1,
                severity: "Warning"
            });
        }
    });

    return issues;
}
// Main analyzer function
async function analyzeCode(code, language) {
    const selectedLanguage = language.toLowerCase();

    if (selectedLanguage === "javascript") {
        return await analyzeJavaScript(code);
    }

    if (selectedLanguage === "python") {
        return await analyzePython(code);
    }

    if (selectedLanguage === "c") {
        return await analyzeC(code);
    }

    if (selectedLanguage === "c++") {
        return await analyzeCpp(code);
    }

    throw new Error(
        "Static analysis supports JavaScript, Python, C and C++ only."
    );
}

module.exports = analyzeCode;