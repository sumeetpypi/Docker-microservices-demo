// frontend/server.js

const express = require("express");
const axios = require("axios");

const app = express();

app.get("/", async (req, res) => {
    let csData = {};
    let pythonData = "";

    // Call C# API
    try {
        const csResponse = await axios.get("http://auth-service:8080/pay");
        csData = csResponse.data;
    } catch (err) {
        csData = { error: "C# service unreachable" };
    }

    // Call Python Flask API
    try {
        const pyResponse = await axios.get("http://notification-service:5000/notify");
        pythonData = pyResponse.data;
    } catch (err) {
        pythonData = "Python service unreachable";
    }

    // Show in browser
    res.send(`
        <html>
        <head>
            <title>Microservices Frontend</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 30px;
                    background: #f5f5f5;
                }
                .box {
                    background: white;
                    padding: 20px;
                    margin-bottom: 20px;
                    border-radius: 8px;
                    box-shadow: 0 0 5px rgba(0,0,0,0.1);
                }
                h1 { color: #333; }
            </style>
        </head>
        <body>

            <h1>Frontend Dashboard</h1>

            <div class="box">
                <h2>C# Service Data</h2>
                <pre>${JSON.stringify(csData, null, 2)}</pre>
            </div>

            <div class="box">
                <h2>Python Flask Data</h2>
                <pre>${pythonData}</pre>
            </div>

        </body>
        </html>
    `);
});

app.listen(3000, () => {
    console.log("Frontend running at Docker");
});