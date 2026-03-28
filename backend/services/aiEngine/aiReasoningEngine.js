function generateInsight(profile, screening, scores) {
    let insight = "";

    if (screening.score >= 5) {
        insight += "Candidate passed initial screening. ";
    } else {
        insight += "Candidate lacks required domain skills. ";
    }

    if (scores.skill >= 7) {
        insight += "Strong technical ability. ";
    } else {
        insight += "Needs improvement in technical skills. ";
    }

    if (scores.communication >= 7) {
        insight += "Communicates clearly. ";
    } else {
        insight += "Communication could be improved. ";
    }

    if (scores.behavior >= 7) {
        insight += "Good teamwork mindset. ";
    } else {
        insight += "Limited collaboration signals. ";
    }

    return insight;
}

module.exports = { generateInsight };