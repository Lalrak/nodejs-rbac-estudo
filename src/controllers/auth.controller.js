import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

class AuthContoller {
  static register = async (req, res) => {
    try {
      const { username, password, role } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({
        username: username,
        password: hashedPassword,
        role: role,
      });
      await newUser.save();

      res
        .status(201)
        .json({ message: `User registred with username ${username}.` });
    } catch (err) {
      res.status(500).json({ message: `Something went wrong.` });
    }
  };

  static login = async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await User.findOne({ username });

      if (!user) {
        res
          .status(404)
          .json({ message: `User with username ${username} not found.` });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        res.status(400).json({ message: "Invalid credential" });
      }

      const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.status(200).json({ token });
    } catch (error) {
      res.status(500).json({ message: `Something went wrong.` });
    }
  };
}

export default AuthContoller;
