const { Category } = require("../models");
const { Op } = require("sequelize");
class ControllerCategory {
  static async getCategory(req, res) {
    try {
      const data = await Category.findAll();
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< ControllerCategory.getCategory");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
  static async createCategory(req, res) {
    try {
      const data = await Category.create(req.body);
      res.status(201).json({ message: "Category created", data });
    } catch (err) {
      console.log(err, "<<<<< ControllerCategory.createCategory");
      if (err.name === "SequelizeValidationError") {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  }
  static async updateCategory(req, res) {
    try {
      const data = await Category.findByPk(req.params.id);
      if (!data) {
        res.status(404).json({ message: "Category not found" });
        return undefined;
      }
      await data.update(req.body);
      res.status(200).json({ message: "Category Update" });
    } catch (err) {
      console.log(err, "<<<<< ControllerCategory.updateCategory");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
module.exports = ControllerCategory;
