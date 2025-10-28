const { User } = require("../models");
const { Op } = require("sequelize");
class ControllerUser {
  static async home(req, res) {
    try {
      res.json({ message: "welcome home" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.home");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
module.exports = ControllerUser;
