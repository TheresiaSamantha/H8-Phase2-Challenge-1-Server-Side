const { User } = require("../models");
const { logIn } = require("../helpers/bcrypt.js");
const { Op } = require("sequelize");
class ControllerUser {
  static async register(req, res) {
    try {
      const user = await User.create(req.body);
      res.status(201).json({
        message: "Register Success",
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
    try {
      res.json({ message: "welcome home" });
    } catch (err) {
      console.log(err, "<<<<< ControllerUser.login");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
module.exports = ControllerUser;
