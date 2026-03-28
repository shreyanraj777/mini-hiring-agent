const { generateInterview } = require("../services/aiEngine/aiInterviewEngine");

// ================= SCREENING =================
const processCandidate = (req, res) => {

    const { name, projects, cgpa, skills } = req.body;

    let score = 0;

    if (projects >= 2) score++;
    if (cgpa >= 7) score++;
    if (skills && skills.length >= 2) score++;

    if (score < 2) {
        return res.json({
            status: "rejected",
            message: "Not shortlisted ❌"
        });
    }

    res.json({
        status: "selected",
        message: "Shortlisted for interview ✅"
    });
};

// ================= START =================
const startInterview = (req, res) => {

    const { domain } = req.body;

    const questions = generateInterview(domain);

    res.json({ questions });
};

// ================= EVALUATE =================
const submitInterview = (req, res) => {

    try {

        const { answers, questions } = req.body;

        console.log("REQ BODY:", req.body);

        // 🔥 FIX 1: prevent crash
        if (!answers || !Array.isArray(answers)) {
            return res.json({
                score: 0,
                total: 0,
                result: "Rejected ❌",
                feedback: "No answers received"
            });
        }

        // 🔥 FIX 2: handle missing questions
        if (!questions || !Array.isArray(questions)) {
            return res.json({
                score: 0,
                total: answers.length,
                result: "Rejected ❌",
                feedback: "Questions missing from request"
            });
        }

        let score = 0;

        questions.forEach((q, i) => {

            const ans = (answers[i] || "").toLowerCase().trim();
            if (!ans) return;

            // THEORY
            if (q.type === "theory") {

                const cleanQ = q.question
                    .toLowerCase()
                    .replace(/[^\w\s]/g, "");

                const words = cleanQ
                    .split(" ")
                    .filter(w => w.length > 4);

                const uniqueWords = [...new Set(words)];

                let match = 0;

                uniqueWords.forEach(word => {
                    if (ans.includes(word)) match++;
                });

                const ratio = match / uniqueWords.length;
                const longEnough = ans.length >= 40;
                const enoughKeywords = match >= 3;
                const wordCount = ans.split(" ").length;

                if (
                    ratio >= 0.7 &&
                    enoughKeywords &&
                    longEnough &&
                    wordCount >= 6
                ) {
                    score++;
                }
            }

            // PRACTICAL
            else if (q.type === "practical") {

                const isCodeLike =
                    ans.includes("function") ||
                    ans.includes("return") ||
                    ans.includes("{") ||
                    ans.includes("=>") ||
                    ans.includes("for") ||
                    ans.includes("while");

                const isDetailed = ans.length >= 30;

                if (isCodeLike && isDetailed) {
                    score++;
                }
            }
        });

        let result = "Rejected ❌";
        let feedback = "Improve answer quality.";

        if (score >= 9) {
            result = "Selected ✅";
            feedback = "Excellent performance.";
        }
        else if (score >= 6) {
            result = "Hold 🤔";
            feedback = "Decent, but needs improvement.";
        }

        res.json({
            score,
            total: questions.length,
            result,
            feedback
        });

    } catch (err) {

        console.error("ERROR:", err);

        res.json({
            score: 0,
            total: 0,
            result: "Rejected ❌",
            feedback: "Server error occurred"
        });
    }
};
module.exports = {
    processCandidate,
    startInterview,
    submitInterview
};