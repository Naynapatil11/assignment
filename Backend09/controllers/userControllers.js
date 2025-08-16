let users = []; // Temporary in-memory storage

// Register new user
const registerUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email required" });
  }

  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);

  res.status(201).json({ message: "User registered", user: newUser });
};

// Get all users
const getUsers = (req, res) => {
  res.json(users);
};

module.exports = { registerUser, getUsers };
