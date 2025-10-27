class Controller {
    static async home(req, res){ // nanti banyak method
        try {
            res.json("welcome home")
        } catch (err) {
            res.json(err)
        }
    }
}
module.exports = Controller