const API = "http://localhost:8080/smart";
let allData = [];
let chart;

function submitData() {
    const data = {
        studentName: document.getElementById("name").value,
        companyName: document.getElementById("company").value,
        role: document.getElementById("role").value,
        cgpa: parseFloat(document.getElementById("cgpa").value),
        status: document.getElementById("status").value
    };

    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(() => {
        alert("Saved Successfully");
        loadData();
    })
    .catch(() => alert("Error saving"));
}

function loadData() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        allData = data;
        display(data);
        dashboard(data);
        drawChart(data);
    })
    .catch(() => alert("Error loading data"));
}

function display(data) {
    const table = document.getElementById("tableBody");
    table.innerHTML = "";

    data.forEach(d => {
        table.innerHTML += `
        <tr>
            <td>${d.id}</td>
            <td>${d.studentName}</td>
            <td>${d.companyName}</td>
            <td>${d.role}</td>
            <td>${d.cgpa}</td>
            <td>${d.status}</td>
            <td><button onclick="deleteData(${d.id})">Delete</button></td>
        </tr>`;
    });
}

function deleteData(id) {
    fetch(API + "/" + id, { method: "DELETE" })
    .then(() => loadData());
}

function searchData() {
    const val = document.getElementById("searchBox").value.toLowerCase();
    const filtered = allData.filter(d =>
        d.studentName.toLowerCase().includes(val)
    );
    display(filtered);
}

function dashboard(data) {
    document.getElementById("total").innerText = data.length;

    const placed = data.filter(d => d.status === "Placed").length;
    document.getElementById("placed").innerText = placed;

    document.getElementById("notPlaced").innerText = data.length - placed;
}

function drawChart(data) {
    const names = data.map(d => d.studentName);
    const cgpa = data.map(d => d.cgpa);

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: names,
            datasets: [{
                label: "CGPA",
                data: cgpa
            }]
        }
    });
}