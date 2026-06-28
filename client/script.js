async function getPlan() {
    const task = document.getElementById('task').value;
    const deadline = document.getElementById('deadline').value;
    const output = document.getElementById('output');
    output.innerText = "Consulting the Guardian AI...";

    try {
        const response = await fetch('http://localhost:5000/api/plan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ task, deadline })
        });
        const data = await response.json();
        output.innerText = data.plan;
    } catch (error) {
        output.innerText = "Error connecting to server.";
    }
}
