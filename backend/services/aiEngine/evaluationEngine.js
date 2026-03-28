function evaluateAnswer(answer) {
    let skill = 5;
    let communication = 5;
    let behavior = 5;

    if (answer.includes("project")) skill += 2;
    if (answer.includes("team")) behavior += 2;
    if (answer.length > 50) communication += 2;

    if (answer.includes("challenge")) skill += 1;
    if (answer.includes("learn")) behavior += 1;

    return {
        skill,
        communication,
        behavior
    };
}

module.exports = { evaluateAnswer };