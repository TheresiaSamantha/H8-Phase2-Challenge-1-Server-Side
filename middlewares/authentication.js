const { verifyToken } = require("../helpers/jwt");
const { User } = require("../models");

module.exports = async function authentication(req, res, next) {
  console.log("1. > Req headers =====>", req.headers);
  if (!req.headers.authorization) {
    next({ name: "UnathorizedError", message: "Invalid token" });
    return;
  }
  const token = req.headers.authorization.split(" ")[1];
  console.log("2. token:", token);

  try {
    //*verify access token nya
    const data = verifyToken(token);
    console.log("3. data:", data);

    //*Kita cek ke db apakah user tersebut masih ada atau tidak
    const user = await User.findByPk(data.id);
    console.log("4. user:", user);
    if (!user) {
      next({ name: "UnathorizedError", message: "Invalid token" });
      return;
    }

    req.user = user;
    next();
  } catch (err) {
    console.log("err:", err);

    if (err.name === "JsonWebTokenError") {
      next({ name: "UnathorizedError", message: "Invalid token" });
    } else {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
};
