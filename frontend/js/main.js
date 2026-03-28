const BASE_URL = "http://localhost:5000";

let questionsList = [];
let isSelected = false;

let startTime = null;
let timerInterval = null;

// ================= PROFILE =================
async function submitData() {

    const data = {
        name: document.getElementById("name").value,
        skills: document.getElementById("skills").value.split(","),
        projects: parseInt(document.getElementById("projects").value),
        cgpa: parseFloat(document.getElementById("cgpa").value),
        domain: document.getElementById("domain").value
    };

    const res = await fetch(`${BASE_URL}/api/feature/process`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await res.json();

    document.getElementById("result").innerText =
        JSON.stringify(result, null, 2);

    if (result.status && result.status.toLowerCase().includes("select")) {

        isSelected = true;

        document.getElementById("interviewSection").style.display = "block";

        alert("Shortlisted ✅ Start Interview");

    } else {
        isSelected = false;
        alert("Not shortlisted ❌");
    }
}

// ================= START INTERVIEW =================
async function startInterview() {

    if (!isSelected) {
        alert("You are not shortlisted!");
        return;
    }

    const domain = document.getElementById("domain").value;

    const res = await fetch(`${BASE_URL}/api/feature/start-interview`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain })
    });

    const data = await res.json();

    questionsList = data.questions;

    // ⏱️ START TIMER
    startTime = new Date();

    let timeBox = document.createElement("div");
    timeBox.id = "timer";
    timeBox.style.margin = "10px 0";
    document.getElementById("questions").innerHTML = "";
    document.getElementById("questions").appendChild(timeBox);

    timerInterval = setInterval(() => {
        let now = new Date();
        let seconds = Math.floor((now - startTime) / 1000);
        document.getElementById("timer").innerText = "Time: " + seconds + " sec";
    }, 1000);

    let html = "<h3>Interview Questions</h3>";

    questionsList.forEach((q, i) => {

        let rows = q.type === "practical" ? 9 : 3;

        html += `
            <div style="margin-bottom:20px">
                <p><b>${i + 1}. ${q.question}</b></p>
                <textarea id="ans${i}" rows="${rows}" 
                placeholder="Write your answer..."></textarea>
            </div>
        `;
    });

    document.getElementById("questions").innerHTML += html;
}

// ================= SUBMIT INTERVIEW =================
async function submitInterview() {

    clearInterval(timerInterval);

    let endTime = new Date();
    let totalTime = Math.floor((endTime - startTime) / 1000);

    let answers = [];

    questionsList.forEach((_, i) => {
        answers.push(document.getElementById(`ans${i}`).value);
    });

    try {

        const res = await fetch(`${BASE_URL}/api/feature/submit-interview`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ answers, questions: questionsList })
        });

        const text = await res.text();   // 🔥 FIRST GET RAW RESPONSE
        console.log("RAW RESPONSE:", text);

        let result;

        try {
            result = JSON.parse(text);   // 🔥 TRY PARSE
        } catch (err) {
            throw new Error("Invalid JSON from backend");
        }

        console.log("PARSED RESULT:", result);

        // SAFE EXTRACTION
        const decision = result.result || result.finalDecision?.decision || "Unknown";
        const avgScore = result.avg || result.finalDecision?.avg || "N/A";
        const reason = result.reason || result.finalDecision?.reason || "No feedback provided";

        let html = `
            <h2>Interview Result</h2>
            <p><b>Status:</b> ${decision}</p>
            <p><b>Score:</b> ${avgScore}</p>
            <p><b>Time Taken:</b> ${totalTime} sec</p>
            <hr>
            <h3>Feedback</h3>
            <p>${reason}</p>
        `;

        document.getElementById("interviewResult").innerHTML = html;

        if (decision.toLowerCase().includes("select")) {
            alert("🎉 Selected!");
        } else {
            alert("❌ Rejected");
        }

    } catch (error) {

        console.error("ERROR:", error);

        // 🔥 ALWAYS SHOW SOMETHING
        document.getElementById("interviewResult").innerHTML = `
            <h2 style="color:red;">Error</h2>
            <p>Something went wrong while submitting interview.</p>
            <p>Check console (F12)</p>
        `;

        alert("⚠️ Error occurred. Check console.");
    }
}

// ================= LOGOUT =================
function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}