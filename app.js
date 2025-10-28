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

// table utama
app.get("/cuisines", Controller.getCuisines);
app.post("/cuisines", Controller.createCuisines);
app.get("/cuisines/:id", Controller.getCuisinesId);
app.put("/cuisines/:id", Controller.updateCuisines);
app.delete("/cuisines/:id", Controller.deleteCuisines);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
