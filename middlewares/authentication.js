const { verifyToken } = require("../helpers/jwt");
const { User } = require("../models");

class Unathorized extends Error {
  constructor(message) {
    super();
    this.name = "UnathorizedError";
    this.message = message;
  }
}

module.exports = async function authentication(req, res, next) {
  // console.log("1. > Req headers =====>", req.headers);
  if (!req.headers.authorization) {
    next(new Unathorized("Invalid token"));
    return;
  }
  const token = req.headers.authorization.split(" ")[1];
  // console.log("2. token:", token);

  try {
    //*verify access token nya
    const data = verifyToken(token);
    // console.log("3. data:", data);

    //*Kita cek ke db apakah user tersebut masih ada atau tidak
    const user = await User.findByPk(data.id);
    // console.log("4. user:", user);
    if (!user) {
      next(new Unathorized("Invalid token"));
      return;
    }

    req.user = user;
    next();
  } catch (err) {
    console.log("err:", err);

    if (err.name === "JsonWebTokenError") {
      next(new Unathorized("Invalid token"));
    } else {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
};
