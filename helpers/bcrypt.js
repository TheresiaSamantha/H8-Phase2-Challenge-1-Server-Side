const bcrypt = require("bcryptjs");
const salt = bcrypt.genSaltSync(8);
function addUser(input) {
  return bcrypt.hashSync(input, salt);
}

function logIn(input, cek) {
  return bcrypt.compareSync(input, cek);
}

module.exports = { addUser, logIn };

// console.log(CekPassword.addUser("test"));
