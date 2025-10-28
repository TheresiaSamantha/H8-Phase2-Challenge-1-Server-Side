const express = require("express");
const Controller = require("./controllers/controller");
const ControllerUser = require("./controllers/controllerUser");
const ControllerCategory = require("./controllers/controllerCategory");
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get("/", Controller.home);

// user
app.post("/register", ControllerUser.register);
app.post("/login", ControllerUser.login);

// table utama
app.get("/cuisines", Controller.getCuisines);
app.post("/cuisines", Controller.createCuisines);
app.get("/cuisines/:id", Controller.getCuisinesId);
app.put("/cuisines/:id", Controller.updateCuisines);
app.delete("/cuisines/:id", Controller.deleteCuisines);

//table support
app.get("/category", ControllerCategory.getCategory);
app.post("/category", ControllerCategory.createCategory);
app.put("/category/:id", ControllerCategory.updateCategory);

// public
app.get("/pub/cuisines", Controller.getCuisines);
app.post("/pub/cuisines", Controller.createCuisines);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
