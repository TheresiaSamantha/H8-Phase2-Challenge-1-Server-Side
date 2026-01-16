// dotnet
require("dotenv").config();

// express
const express = require("express");
const app = express();

// Controller
const Controller = require("./controllers/controller");
const ControllerUser = require("./controllers/controllerUser");
const ControllerCategory = require("./controllers/controllerCategory");

// middlewar
const authentication = require("./middlewares/authentication");
const guardAdmin = require("./middlewares/guardAdmin");
const onlyUser = require("./middlewares/onlyUser");
const errorHandler = require("./middlewares/errorHandler");

// coordinat ke font end
var cors = require("cors");

// use
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

// landpage
app.get("/", Controller.home);

// user login
app.post("/login", ControllerUser.login);

// public
app.get("/pub/cuisines", Controller.getCuisines);
app.get("/pub/cuisines/:id", Controller.getCuisinesId);
app.get("/category", ControllerCategory.getCategory);

app.use(authentication);

//Daftar user
app.post("/add-user", guardAdmin, ControllerUser.addUser);

// table utama
app.get("/cuisines", Controller.getCuisinesAut);
app.post("/cuisines", Controller.createCuisines);
app.get("/cuisines/:id", Controller.getCuisinesIdAut);
app.put("/cuisines/:id", onlyUser, Controller.updateCuisines);
app.delete("/cuisines/:id", onlyUser, Controller.deleteCuisines);

//table support
app.post("/category", ControllerCategory.createCategory);
app.put("/category/:id", ControllerCategory.updateCategory);

//add gambar
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

app.patch(
  "/cuisines/:id/cover-url",
  // onlyUser,
  upload.single("image"),
  Controller.updateCoverUrlById
);

app.use(errorHandler);

module.exports = app;
