const { User } = require("../models");
const { logIn } = require("../helpers/bcrypt.js");
const { signToken } = require("../helpers/jwt");
class ControllerUser {
  static async addUser(req, res) {
    try {
      const user = await User.create(req.body);
      res.status(201).json({
        message: "Add User Success",
        data: {
          id: user.id,
          email: user.email,
        },
      });
    } catch (err) {
      console.log(err, "<<<<< ControllerUser.register");
      if (
        err.name === "SequelizeValidationError" ||
        err.name === "SequelizeUniqueConstraintError"
      ) {
        res.status(400).json({
          message: err.errors.map((el) => {
            return el.message;
          }),
        });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  }
  static async login(req, res) {
    const { email, password } = req.body;
    // check input
    if (!email) {
      res.status(400).json({ message: "email is required" });
      return;
    }
    if (!password) {
      res.status(400).json({ message: "password is required" });
      return;
    }
    try {
      //check user
      const user = await User.findOne({ where: { email } });
      if (!user) {
        res.status(401).json({ message: "Invalid email/password" });
        return;
      }

      //check password
      const isPasswordValid = logIn(password, user.password);
      if (!isPasswordValid) {
        res.status(401).json({ message: "Invalid email/password" });
        return;
      }

      const token = signToken({ id: user.id });
      res.status(200).json({ message: "Login Success", access_token: token });
    } catch (err) {
      console.log(err, "<<<<< ControllerUser.login");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
module.exports = ControllerUser;
