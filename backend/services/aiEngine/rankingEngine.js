function rankCandidates(candidates) {

    const ranked = candidates.map(c => {

        const score =
            (c.screening?.score || 0) +
            (c.scores?.skill || 0) +
            (c.scores?.communication || 0) +
            (c.scores?.behavior || 0);

        return {
            name: c.name,
            score,
            decision: c.finalDecision?.decision
        };
    });

    ranked.sort((a, b) => b.score - a.score);

    return ranked;
}

module.exports = { rankCandidates };