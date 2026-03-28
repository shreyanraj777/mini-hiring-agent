function screenCandidate(profile) {
    let score = 0;
    let reasoning = [];

    // Domain-based weighting
    if (profile.domain === "web") {
        if (profile.skills.includes("javascript")) {
            score += 3;
            reasoning.push("Has JavaScript for web");
        }
        if (profile.skills.includes("react")) {
            score += 2;
            reasoning.push("Knows React");
        }
    }

    if (profile.domain === "ai") {
        if (profile.skills.includes("python")) {
            score += 3;
            reasoning.push("Has Python for AI");
        }
    }

    // Experience signals
    if (profile.projects >= 2) {
        score += 2;
        reasoning.push("Good project experience");
    }

    if (profile.cgpa >= 7) {
        score += 2;
        reasoning.push("Good academic score");
    }

   return {
    shortlisted: score >= 5,
    score,
    reasoning,
    feedback: reasoning.join(", ")
};
}

module.exports = { screenCandidate };