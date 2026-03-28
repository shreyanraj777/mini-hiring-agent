const db = require("../config/db");

// ================= REGISTER =================
const register = async (req, res) => {

    const { name, email, password } = req.body;

    try {
        await db.query(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            [name, email, password]
        );

        res.json({
            status: "success",
            message: "Registered successfully"
        });

    } catch (err) {
        res.json({ message: "Error registering" });
    }
};

// ================= LOGIN =================
const login = async (req, res) => {

    const { email, password } = req.body;

    try {
        const [rows] = await db.query(
            "SELECT * FROM users WHERE email = ? AND password = ?",
            [email, password]
        );

        if (rows.length === 0) {
            return res.json({ message: "Invalid credentials" });
        }

        res.json({
            status: "success",
            message: "Login successful",
            user: rows[0]
        });

    } catch (err) {
        res.json({ message: "Error logging in" });
    }
};

module.exports = { register, login };