const User = require("../models/user");

module.exports = {
  // POST /register-33861536
  register: async (req, res) => {
    try {
      const lastUser = await User.findOne().sort({ userId: -1 });
      const nextId = lastUser
        ? (parseInt(lastUser.userId.substring(2)) + 1).toString().padStart(5, "0")
        : "00001";
      const userId = `U-${nextId}`;

      const newUser = new User({
        userId,
        email: req.body.email,
        password: req.body.password,
        fullname: req.body.fullname,
        role: req.body.role,
        phone: req.body.phone,
      });

      await newUser.save();
      res.status(201).json({ message: 'success', user: newUser });
    } catch (error) {
      const roles = User.schema.path("role").enumValues;
      console.error(error.message);
      res.status(400).json({ message: 'fail', error: error.message });
    }
  },

  // POST /login-33861536
  login: async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && user.password === password) {
      user.isLoggedIn = true;
      await user.save();
      res.json({ message: 'success', user: user });
    } else {
      res.status(401).json({ message: 'fail', error: 'incorrect username or password' });
    }
  },
};
