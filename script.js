document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        dob: document.getElementById("dob").value,
        department: document.getElementById("department").value,
        phone: document.getElementById("phone").value
    };

    fetch("/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(res => res.text())
    .then(data => {
        alert(data);
        document.getElementById("studentForm").reset();
    })
    .catch(error => console.error("Error:", error));
});
