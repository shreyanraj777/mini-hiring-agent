function makeDecision(scores) {
    const avg = (scores.skill + scores.communication + scores.behavior) / 3;

    let decision;
    let reason;

    if (avg >= 7) {
        decision = "Hire ✅";
        reason = "Strong across all areas";
    } else if (avg >= 5) {
        decision = "Hold 🤔";
        reason = "Average performance";
    } else {
        decision = "Reject ❌";
        reason = "Weak communication/skills";
    }

    return {
        decision,
        avg,
        reason
    };
}

module.exports = { makeDecision };