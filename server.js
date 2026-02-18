const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1100',  // add your MySQL password if any
    database: 'student_db',
    port: 3306
});

db.connect(err => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

app.post('/register', (req, res) => {
    const { name, email, dob, department, phone } = req.body;

    const sql = "INSERT INTO students (name, email, dob, department, phone) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [name, email, dob, department, phone], (err, result) => {
        if (err) {
            console.log("Insert error:", err);
            res.status(500).send("Database Error");
        } else {
            res.send("Student Registered Successfully");
        }
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
