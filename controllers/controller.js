const { Cuisine, User, Category } = require("../models");
const { Op, Model } = require("sequelize");
class Controller {
  static async home(req, res) {
    try {
      res.json({ message: "welcome home" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.home");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
  static async getCuisines(req, res) {
    try {
      const data = await Cuisine.findAll();
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< Controllor.getCuisines");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
  static async getCuisinesAut(req, res) {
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
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
  static async createCuisines(req, res) {
    try {
      const food = await Cuisine.create(req.body);
      res.status(201).json({ message: "Cuisine created", data: food });
    } catch (err) {
      console.log(err, "<<<<< Controllor.createCuisines");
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
  static async getCuisinesId(req, res) {
    try {
      const { id } = req.params;
      const data = await Cuisine.findByPk(id);
      if (!data) {
        res.status(404).json({ message: "Cuisine not found" });
        return undefined;
      }
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< Controllor.getCuisinesId");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
  static async getCuisinesIdAut(req, res) {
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
        res.status(404).json({ message: "Cuisine not found" });
        return undefined;
      }
      res.status(200).json(data);
    } catch (err) {
      console.log(err, "<<<<< Controllor.getCuisinesId");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
  static async updateCuisines(req, res) {
    try {
      const data = await Cuisine.findByPk(req.params.id);
      if (!data) {
        res.status(404).json({ message: "Cuisine not found" });
        return undefined;
      }
      await data.update(req.body);
      res.status(200).json({ message: "Cuisine Update" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.updateCuisines");
      if (err.name === "SequelizeValidationError") {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  }
  static async deleteCuisines(req, res) {
    try {
      const data = await Cuisine.findByPk(req.params.id);
      if (!data) {
        res.status(404).json({ message: "Cuisine not found" });
        return undefined;
      }
      await data.destroy();
      res.status(200).json({ message: "Cuisine deleted" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.deleteCuisines");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
module.exports = Controller;
