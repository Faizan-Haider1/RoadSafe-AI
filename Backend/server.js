const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Welcome Route
app.get("/welcome", (req, res) => {
    res.send("Welcome to RoadSafe AI Backend!");
});

// Test Database Route
app.get("/test-db", async (req, res) => {

    try {
        const result = await pool.query("SELECT NOW()");

        res.send("PostgreSQL Database Connected Successfully!");

    } catch (err) {
        console.log(err.message);
        res.status(500).send("Database Connection Failed");
    }

});

 // ================= USER CRUD =================

// GET: Display All Users
app.get("/users", async (req, res) => {

    try {
        const result = await pool.query(
            "SELECT user_id, full_name, email, created_at FROM users"
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).send(err.message);
    }

});

// POST: Add New User
app.post("/users", async (req, res) => {

    try {
        const { full_name, email, password_hash } = req.body;

        if (!full_name || !email || !password_hash) {
            return res.status(400).send("All fields are required");
        }

        const result = await pool.query(
            "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) RETURNING user_id, full_name, email",
            [full_name, email, password_hash]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {
        res.status(500).send(err.message);
    }

});

// PUT: Update User
app.put("/users/:id", async (req, res) => {

    try {
        const { full_name, email } = req.body;
        const { id } = req.params;

        if (!full_name || !email) {
            return res.status(400).send("Name and email are required");
        }

        const result = await pool.query(
            "UPDATE users SET full_name = $1, email = $2 WHERE user_id = $3 RETURNING user_id, full_name, email",
            [full_name, email, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).send("User not found");
        }

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).send(err.message);
    }

});

// DELETE: Remove User
app.delete("/users/:id", async (req, res) => {

    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM users WHERE user_id = $1 RETURNING user_id",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).send("User not found");
        }

        res.send("User deleted successfully");

    } catch (err) {
        res.status(500).send(err.message);
    }

});


 // ================= ROAD CONDITIONS CRUD =================

// GET: Display All Road Conditions
app.get("/road_conditions", async (req, res) => {

    try {
        const result = await pool.query(
            "SELECT * FROM road_conditions"
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).send(err.message);
    }

});
function checkRoadCondition(req, res, next) {
    const body = req.body || {};
    const texts = ["weather_condition", "sunrise_sunset"];
    const numbers = ["temperature", "visibility", "humidity", "wind_speed"];
    const booleans = ["amenity", "crossing", "junction", "traffic_signal"];

    if (texts.some(f => typeof body[f] !== "string" || !body[f]) ||
        numbers.some(f => typeof body[f] !== "number") ||
        booleans.some(f => typeof body[f] !== "boolean")) {
        return res.status(400).send("Missing or invalid road condition data");
    }
    next();
}
// POST: Add New Road Condition
app.post("/road_conditions",checkRoadCondition, async (req, res) => {

    try {
        const {
            user_id,
            weather_condition,
            temperature,
            visibility,
            humidity,
            wind_speed,
            amenity,
            crossing,
            junction,
            traffic_signal,
            sunrise_sunset
        } = req.body;

        const result = await pool.query(
            `INSERT INTO road_conditions
            (user_id, weather_condition, temperature, visibility,
            humidity, wind_speed, amenity, crossing, junction,
            traffic_signal, sunrise_sunset)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
            RETURNING *`,
            [
                user_id,
                weather_condition,
                temperature,
                visibility,
                humidity,
                wind_speed,
                amenity,
                crossing,
                junction,
                traffic_signal,
                sunrise_sunset
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {
        res.status(500).send(err.message);
    }

});

// PUT: Update Road Condition
app.put("/road_conditions/:id",checkRoadCondition, async (req, res) => {

    try {
        const {
            weather_condition,
            temperature,
            visibility,
            humidity,
            wind_speed,
            amenity,
            crossing,
            junction,
            traffic_signal,
            sunrise_sunset
        } = req.body;

        const { id } = req.params;

        const result = await pool.query(
            `UPDATE road_conditions SET
            weather_condition=$1, temperature=$2, visibility=$3,
            humidity=$4, wind_speed=$5, amenity=$6, crossing=$7,
            junction=$8, traffic_signal=$9, sunrise_sunset=$10
            WHERE condition_id=$11
            RETURNING *`,
            [
                weather_condition,
                temperature,
                visibility,
                humidity,
                wind_speed,
                amenity,
                crossing,
                junction,
                traffic_signal,
                sunrise_sunset,
                id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).send("Road condition not found");
        }

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).send(err.message);
    }

});

// DELETE: Remove Road Condition
app.delete("/road_conditions/:id", async (req, res) => {

    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM road_conditions WHERE condition_id=$1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).send("Road condition not found");
        }

        res.send("Road condition deleted successfully");

    } catch (err) {
        res.status(500).send(err.message);
    }

});

 // ================= PREDICTIONS CRUD =================

// GET: Display All Predictions
app.get("/predictions", async (req, res) => {

    try {
        const result = await pool.query(
            "SELECT * FROM predictions"
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).send(err.message);
    }

});

// POST: Add New Prediction
app.post("/predictions", async (req, res) => {

    try {
        const { condition_id, predicted_severity } = req.body;

        if (!condition_id || !predicted_severity) {
            return res.status(400).send("All fields are required");
        }

        if (![1, 2, 3, 4].includes(Number(predicted_severity))) {
            return res.status(400).send("Severity must be between 1 and 4");
        }

        const result = await pool.query(
            `INSERT INTO predictions
            (condition_id, predicted_severity, created_at)
            VALUES ($1, $2, CURRENT_TIMESTAMP)
            RETURNING *`,
            [condition_id, predicted_severity]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {
        res.status(500).send(err.message);
    }

});

// PUT: Update Prediction
app.put("/predictions/:id", async (req, res) => {

    try {
        const { predicted_severity } = req.body;
        const { id } = req.params;

        if (![1, 2, 3, 4].includes(Number(predicted_severity))) {
            return res.status(400).send("Severity must be between 1 and 4");
        }

        const result = await pool.query(
            `UPDATE predictions
            SET predicted_severity = $1
            WHERE prediction_id = $2
            RETURNING *`,
            [predicted_severity, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).send("Prediction not found");
        }

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).send(err.message);
    }

});

// DELETE: Remove Prediction
app.delete("/predictions/:id", async (req, res) => {

    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM predictions WHERE prediction_id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).send("Prediction not found");
        }

        res.send("Prediction deleted successfully");

    } catch (err) {
        res.status(500).send(err.message);
    }

});


// Centralized Error Handling
app.use((err, req, res, next) => {

    console.log(err.message);

    res.status(500).send("Internal Server Error");

});

// Export App for Vercel
module.exports = app;

// Start Server Locally
if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
}
