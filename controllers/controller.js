const { Cuisine, User, Category } = require("../models");
const { Op, where } = require("sequelize");
const qs = require("qs");

//import upload cloud
const cloudinary = require("cloudinary").v2;
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
class Controller {
  static async updateCoverUrlById(req, res, next) {
    try {
      console.log(req.file, req.body, "<<<< data upload gambar");

      const data = await Cuisine.findByPk(req.params.id);
      if (!data) {
        throw { name: "NotFound", message: "Cuisine not found" };
      }

      const dataUpload = `data:${
        req.file.mimetype
      };base64,${req.file.buffer.toString("base64")}`;
      const result = await cloudinary.uploader.upload(dataUpload, {
        folder: "Phase 2 - GC1",
        public_id: req.body.name || req.file.originalname,
      });

      await data.update({ imgUrl: result.secure_url });
      res.status(200).json({ message: "Cover url has been upload" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.updateCoverUrlById");
      next(err);
    }
  }
  static async home(req, res, next) {
    try {
      res.status(200).json({ message: "welcome home" });
    } catch (err) {
      console.log(err, "<<<<< Controllor.home");
      next(err);
    }
  }
  static async getCuisines(req, res, next) {
    try {
      const { filter, sort, search, page } = qs.parse(req.query);
      console.log("🚀 ~ Controller ~ getCuisines ~ page:", page);

      let opt = {
        limit: 10,
        offset: 0,
        where: {},
        order: [
          ["id", "ASC"], // or 'DESC'
        ],
      };
      if (filter) {
        opt.where.CategoryId = filter;
      }

      if (sort) {
        // const ordering = sort[0] === "-" ? "DESC" : "ASC";
        // const columName = ordering === "DESC" ? sort.slice(1) : sort;
        opt.order = [["createdAt", sort]];
      }
      if (search) {
        opt.where.name = {
          [Op.iLike]: `%${search}%`,
        };
      }

      if (page) {
        // if (page.size) {
        //   let jmlData = Number(page.size);
        //   let skip = Number(page.number);
        //   if (skip > 1) {
        //     opt.offset = (skip - 1) * jmlData;
        //   }
        //   opt.limit = jmlData;
        // }
        let skip = Number(page);
        console.log("🚀 ~ Controller ~ getCuisines ~ skip:", skip);
        if (skip > 1) {
          opt.offset = (skip - 1) * 10;
        }
        opt.limit = 10;
      }

      const { rows, count } = await Cuisine.findAndCountAll(opt);
      res.status(200).json({
        data: rows,
        totalPages: Math.ceil(count / opt.limit),
        currentPage: Number(page),
        totalData: count,
        dataPerPage: opt.limit,
      });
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
      // console.log(typeof data === "object" ? "benar" : "salah");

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
      delete req.body.AuthorId;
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
