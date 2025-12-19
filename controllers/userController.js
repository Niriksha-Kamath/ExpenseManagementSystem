const userModel = require('../models/userModel');


const loginController = async (req,res) => {
    // Logic for user login
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email, password });
        if (!user) {
            res.status(404).send('User not found');
        }
        res.status(200).send({ message: "Login successful", user });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const registerController = async (req , res) => {
    // Logic for user registration
    try {
        const { name, email, password } = req.body;
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).send('User already exists');
        }
        const newUser = new userModel({ name, email, password });
        await newUser.save();
        res.status(201).send({ message: "User registered successfully", newUser });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    loginController,
    registerController,
};