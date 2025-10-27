"use strict";
const fs = require("fs").promises;
const { addUser } = require("../helpers/bcrypt.js");
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    let data = JSON.parse(await fs.readFile("./data/users.json", "utf8")).map(
      (el) => {
        el.createdAt = new Date();
        el.updatedAt = new Date();
        el.password = addUser(el.password);
        return el;
      }
    );
    await queryInterface.bulkInsert("Users", data);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Users", null, {});
  },
};
