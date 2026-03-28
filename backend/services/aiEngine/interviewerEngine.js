function assignInterviewer(profile, interviewers) {

    const matched = interviewers.filter(i =>
        i.domain === profile.domain
    );

    if (matched.length === 0) {
        return { name: "No interviewer ❌" };
    }

    matched.sort((a, b) => b.experience - a.experience);

    return matched[0];
}

module.exports = { assignInterviewer };
