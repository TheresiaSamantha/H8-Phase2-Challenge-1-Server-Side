const { Category } = require("../models");
const { Op } = require("sequelize");
class ControllerCategory {
  static async getCategory(req, res, next) {
    try {
      const data = await Category.findAll();
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< ControllerCategory.getCategory");
      next(err);
    }
  }
  static async createCategory(req, res, next) {
    try {
      const data = await Category.create(req.body);
      res.status(201).json({ message: "Category created", data });
    } catch (err) {
      console.log(err, "<<<<< ControllerCategory.createCategory");
      next(err);
    }
  }
  static async updateCategory(req, res, next) {
    try {
      const data = await Category.findByPk(req.params.id);

      if (!data) {
        throw { name: "NotFound", message: "Category not found" };
      }
      await data.update(req.body);
      res.status(200).json({ message: "Category Update" });
    } catch (err) {
      console.log(err, "<<<<< ControllerCategory.updateCategory");
      next(err);
    }
  }
}
module.exports = ControllerCategory;
