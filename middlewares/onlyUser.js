const { Cuisine } = require("../models");

const onlyUser = async (req, res, next) => {
  const { id } = req.params;
  const cekUser = await Cuisine.findByPk(id);
  if (!cekUser) {
    next({ name: "NotFound", message: "Data not found" });
  }
  // console.log("Id usernya adalah:", cekUser.AuthorId);

  // console.log("> req.user", req.user.toJSON());
  if (req.user.id === cekUser.AuthorId) {
    next();
  } else if (req.user.role === "Admin") {
    next();
  } else {
    next({ name: "ForbiddenError", message: "Bukan pengguna yang bisa akses" });
  }
};
module.exports = onlyUser;
