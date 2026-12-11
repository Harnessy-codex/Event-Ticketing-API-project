
import { users } from '../config/database.js';

//Get all users
export const getAllUsers = (req, res) => {
    res.status(200).json(users);
};

//Get user by ID
export const getUserById = (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    res.status(200).json(user);
};

//Create a new user
export const createUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    const newUser = {
        id: users.length > 0
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        message: 'User created successfully',
        user: newUser
    });
};

//Update user
export const updateUser = (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    user.name = name;
    user.email = email;

    res.status(200).json({
        message: 'User updated successfully',
        user
    });
};

//Delete user
export const deleteUser = (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    users.splice(index, 1);

    res.status(200).json({
        message: 'User deleted successfully'
    });
};
