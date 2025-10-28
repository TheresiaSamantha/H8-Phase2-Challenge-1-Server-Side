require("dotenv").config();

const express = require("express");
const Controller = require("./controllers/controller");
const ControllerUser = require("./controllers/controllerUser");
const ControllerCategory = require("./controllers/controllerCategory");
const app = express();
const port = process.env.PORT;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get("/", Controller.home);

// user
app.post("/add-user", ControllerUser.addUser);
app.post("/login", ControllerUser.login);

// public
app.get("/pub/cuisines", Controller.getCuisines);
app.get("/pub/cuisines/:id", Controller.getCuisinesId);

// table utama
app.get("/cuisines", Controller.getCuisinesAut);
app.post("/cuisines", Controller.createCuisines);
app.get("/cuisines/:id", Controller.getCuisinesIdAut);
app.put("/cuisines/:id", Controller.updateCuisines);
app.delete("/cuisines/:id", Controller.deleteCuisines);

//table support
app.get("/category", ControllerCategory.getCategory);
app.post("/category", ControllerCategory.createCategory);
app.put("/category/:id", ControllerCategory.updateCategory);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
