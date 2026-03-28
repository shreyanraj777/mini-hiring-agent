export async function processCandidate(data) {
    const response = await fetch("/api/feature/process", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return await response.json();
}