const { Cuisine, User, Category } = require("../models");
const { Op, Model } = require("sequelize");
class Controller {
  static async home(req, res, next) {
    try {
      res.json({ message: "welcome home" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.home");
      next(err);
    }
  }
  static async getCuisines(req, res, next) {
    try {
      const data = await Cuisine.findAll();
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< Controllor.getCuisines");
      next(err);
    }
  }
  static async getCuisinesAut(req, res, next) {
    try {
      const data = await Cuisine.findAll({
        include: {
          model: User,
          attributes: {
            exclude: ["password"],
          },
        },
      });
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< Controllor.getCuisines");
      next(err);
    }
  }
  static async createCuisines(req, res, next) {
    try {
      const food = await Cuisine.create(req.body);
      res.status(201).json({ message: "Cuisine created", data: food });
    } catch (err) {
      console.log(err, "<<<<< Controllor.createCuisines");
      next(err);
    }
  }
  static async getCuisinesId(req, res, next) {
    try {
      const { id } = req.params;
      const data = await Cuisine.findByPk(id);
      if (!data) {
        throw { name: "NotFound", message: "Cuisine not found" };
      }
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< Controllor.getCuisinesId");
      next(err);
    }
  }
  static async getCuisinesIdAut(req, res, next) {
    try {
      const { id } = req.params;
      const data = await Cuisine.findByPk(id, {
        include: {
          model: User,
          attributes: {
            exclude: ["password"],
          },
        },
      });
      if (!data) {
        throw { name: "NotFound", message: "Cuisine not found" };
      }
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< Controllor.getCuisinesId");
      next(err);
    }
  }
  static async updateCuisines(req, res, next) {
    try {
      const data = await Cuisine.findByPk(req.params.id);
      if (!data) {
        throw { name: "NotFound", message: "Cuisine not found" };
      }
      await data.update(req.body);
      res.status(200).json({ message: "Cuisine Update" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.updateCuisines");
      next(err);
    }
  }
  static async deleteCuisines(req, res, next) {
    try {
      const data = await Cuisine.findByPk(req.params.id);
      if (!data) {
        throw { name: "NotFound", message: "Cuisine not found" };
      }
      await data.destroy();
      res.status(200).json({ message: "Cuisine deleted" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.deleteCuisines");
      next(err);
    }
  }
}
module.exports = Controller;
