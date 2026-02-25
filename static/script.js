const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        branch: document.getElementById("branch").value,
        roll: document.getElementById("roll").value.trim()
    };

    if (!data.name || !data.phone || !data.branch || !data.roll) {
        message.style.color = "red";
        message.innerText = "All fields required!";
        return;
    }

    fetch("/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(student => {

        table.innerHTML = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.phone}</td>
                <td>${student.branch}</td>
                <td>${student.roll}</td>
            </tr>
        `;

        message.style.color = "green";
        message.innerText = "Student Added Successfully!";
        form.reset();
    })
    .catch(err => {
        message.style.color = "red";
        message.innerText = "Error occurred!";
        console.error(err);
    });
});