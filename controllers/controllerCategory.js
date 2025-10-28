const { Category } = require("../models");
const { Op } = require("sequelize");
class ControllerCategory {
  static async home(req, res) {
    try {
      res.json({ message: "welcome home" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.home");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
module.exports = ControllerCategory;
