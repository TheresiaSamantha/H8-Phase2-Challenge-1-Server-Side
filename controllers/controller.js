class Controller {
  static async home(req, res) {
    // nanti banyak method
    try {
      res.json("welcome home");
    } catch (err) {
      console.log(err, "Controllor.home");
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
module.exports = Controller;
