
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// REGISTER USER
const registerUser = async (req, res) => {
    console.log("Registration Request Received!");
    console.log("Form Data Received:", {
        name: req.body.name,
        email: req.body.email,
        passwordReceived: Boolean(req.body.password)
    });

    try {
        const { name, email, password } = req.body;

        // Check empty fields
        if (!name || !email || !password) {
            return res.status(400).send("Please fill all fields.");
        }

        // Check password length
        if (password.length < 6) {
            return res.status(400).send("Password must be at least 6 characters.");
        }

        // Check existing user
        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            return res.status(409).send("This email is already registered. Please login.");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword
        });

        await newUser.save();

        console.log("Registration Successful!");

        res.redirect("/login.html");

    } catch (error) {
        console.error("REGISTRATION ERROR:", error);
        res.status(500).send("Registration failed: " + error.message);
    }
};


// LOGIN USER
const loginUser = async (req, res) => {
    console.log("Login Request Received!");

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).send("Please enter email and password.");
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).send("Invalid email or password.");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).send("Invalid email or password.");
        }

        req.session.userId = user._id;

        console.log("Login Successful!");

        res.redirect("/jobs.html");

    } catch (error) {
        console.error("LOGIN ERROR:", error);
        res.status(500).send("Login failed: " + error.message);
    }
};


// LOGOUT USER
const logoutUser = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error("Logout Error:", error);
            return res.status(500).send("Logout failed.");
        }

        res.clearCookie("connect.sid");
        res.redirect("/login.html");
    });
};


module.exports = {
    registerUser,
    loginUser,
    logoutUser
};

